/* PART 05: 설정과 지식 관리 (D5, 15%) */
window.CCAO.p5 = { id:"p5", lessons:[

  /* ================= CH 1 Projects 지침·지식 설정 ================= */
  { id:"p5c1", ch:"CH 1", obj:"5.1", title:"프로젝트 지침과 지식 기반 설정", steps:[
    {type:"concept", kind:"PART BRIEFING · 파트 설명", h:"PART 05 · 설정과 지식 관리",
     html:`<h4>① 다루는 영역</h4>
      <ul>
        <li>단원: D5 설정과 지식 관리<span class="en">(Configuration and Knowledge Management)</span></li>
        <li>주제: 미리 갖춘 환경에서 매번 같은 수준의 결과를 내는 방법. 프로젝트 설정, 지식 기반과 커넥터, 고정 지시, 설정 유지</li>
        <li>출제 비중: 15%</li>
      </ul>
      <h4>② 챕터 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>
        <tr><td>CH 1</td><td>[[프로젝트 지침과 지식 기반 설정|p5c1]]</td><td>프로젝트 설정<span class="en">(Project Configuration)</span></td></tr>
        <tr><td>CH 2</td><td>[[업로드 자료와 커넥터 관리|p5c2]]</td><td>커넥터와 지식 기반 관리<span class="en">(Connector and Knowledge Management)</span></td></tr>
        <tr><td>CH 3</td><td>[[고정 지시 작성|p5c3]]</td><td>고정 지시 설계<span class="en">(Persistent-Instruction Design)</span></td></tr>
        <tr><td>CH 4</td><td>[[설정·지식·지침 유지·갱신|p5c4]]</td><td>설정 유지와 품질 저하 진단<span class="en">(Configuration Lifecycle and Degradation)</span></td></tr>
        <tr><td>CH 5</td><td>[[결과에 따른 설정 조정|p7c2]]</td><td>설정 유지와 품질 저하 진단<span class="en">(Configuration Lifecycle and Degradation)</span></td></tr>
      </table></div>
      <h4>③ 출제 형태</h4>
      <ul>
        <li>상황의 예
          <ul>
            <li>팀원이 매번 같은 자료를 붙여넣음</li>
            <li>사람마다 결과가 다름</li>
            <li>잘 되던 결과가 조금씩 틀어짐</li>
          </ul>
        </li>
        <li>질문
          <ul>
            <li>어디에 설정할 것인가?<span class="en">(Where should this be configured?)</span></li>
            <li>먼저 할 일은?<span class="en">(What should they do FIRST?)</span></li>
            <li>가장 가능성 높은 원인은?<span class="en">(What is the MOST likely cause?)</span></li>
          </ul>
        </li>
        <li>자주 나오는 오답
          <ul>
            <li>프롬프트를 더 길게 쓰기</li>
            <li>상위 모델로 바꾸기</li>
            <li>Claude에게 "기억해 줘"라고 말하기</li>
          </ul>
        </li>
        <li><a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=9" target="_blank" rel="noopener">공식 샘플 2 ↗</a>(품질이 떨어진 제안서 프로젝트)이 이 단원 문항. 해설은 [[0-2 레슨|p0l2#2]]</li>
      </ul>
      <h4>④ 연계</h4>
      <ul>
        <li>공식 준비 강좌: <a href="https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/configuration-knowledge-management" target="_blank" rel="noopener">모듈 5 설정과 지식 관리<span class="en">(Configuration &amp; Knowledge Management)</span> ↗</a>, <a href="https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/troubleshooting-optimization" target="_blank" rel="noopener">모듈 7 문제 해결과 최적화<span class="en">(Troubleshooting &amp; Optimization)</span> ↗</a></li>
        <li>[[업무 흐름 지도|p0l1#1]]의 ② 환경 설정 단계</li>
      </ul>
      `},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"설정된 기준선(configured baseline): 모든 새 대화가 같은 상태에서 출발하게 만든 환경",
     html:`<h4>① 사용과 운영</h4>
      <div class="tbl"><table>
        <tr><th>방식</th><th>뜻</th><th>결과</th></tr>
        <tr><td>사용(using)</td><td>매번 프롬프트로 맥락을 새로 줌</td><td>각자 매일 맥락을 다시 만들고, 결과가 사람마다 다름</td></tr>
        <tr><td>운영(operating)</td><td>미리 갖춘 환경에서 대화 시작</td><td>두 사람이 같은 질문을 해도 같은 수준의 답</td></tr>
      </table></div>
      <ul>
        <li>설정된 기준선: 프로젝트 하나의 설정과 계정에 등록된 스킬을 합친 것</li>
        <li>설정은 한 번 해 두면 이후 모든 대화에 효과. 시간이 지나면 낡으므로 점검 필요 ([[CH 4|p5c4]])</li>
      </ul>
      <h4>② 네 가지 설정 위치</h4>
      <div class="tbl"><table>
        <tr><th>설정 위치</th><th>담는 것</th><th>담지 않는 것</th><th>예시</th></tr>
        <tr><td>프로젝트 지침</td><td>행동: 어조, 기본 형식, 검증 습관. 그 프로젝트의 모든 대화에 처음부터 적용</td><td>사실 자료, 긴 절차</td><td>"수치 옆에 출처 파일명을 괄호로 표시"</td></tr>
        <tr><td>지식 기반</td><td>사실: 문서, 정책, 사양. 대화마다 다시 올리지 않고 참조</td><td>행동 규칙</td><td>브랜드 가이드 PDF, 제품 사양표</td></tr>
        <tr><td>스킬</td><td>절차: 여러 단계의 반복 작업. 계정 단위로 등록하고, 관련 작업이면 어느 프로젝트에서든 Claude가 불러 씀</td><td>한 번 쓰고 마는 지시</td><td>월간 실적 데이터를 보고서 양식으로 정리하는 6단계</td></tr>
        <tr><td>프로젝트 메모리</td><td>연속성: 합의된 결정, 담당자, 선호. 프로젝트마다 따로 쌓이고 다른 프로젝트에서 쓰이지 않음. 프로젝트 밖 대화의 계정 메모리는 함께 쓰임</td><td>바뀌지 않는 참조 사실</td><td>"보도자료 최종 승인자는 홍보팀장"</td></tr>
      </table></div>
      <ul>
        <li>지식 기반과 메모리의 구분: 안정적인 참조 사실은 지식 기반, 계속 바뀌는 프로젝트 결정 기록은 메모리</li>
        <li>스킬은 특정 프로젝트 안에 있지 않음. 계정에 한 번 만들어 두면 필요한 모든 프로젝트에서 재사용</li>
        <li>프로젝트 안의 대화들은 지침과 지식 기반을 공유하지만 서로의 대화 내용은 보지 못함</li>
      </ul>
      <div class="sample"><span class="sl">예시 · 프로젝트 설정 한 장 (가상 고객사 '누리헬스' 보도자료 프로젝트)</span>[지침]
- 독자는 일간지·전문지 기자. 평서문으로 쓰고 한 문단은 3문장 이하
- 첫 문단에 누가, 무엇을, 언제를 모두 넣음
- 수치는 지식 기반 파일에 있는 것만 쓰고 옆에 (출처: 파일명)을 붙임
- 파일에 없는 수치가 필요하면 [확인 필요]로 남김
[지식 기반]
- 누리헬스_회사소개_2026.pdf
- 슬림밴드3_제품사양표.xlsx
- 보도자료_표기원칙.docx
- 대표이사_인용문_승인본.docx
[스킬 · 계정 단위]
- 보도자료 배포 양식 정리 (본문을 배포용 양식으로 바꾸는 5단계)
[프로젝트 메모리]
- 보도자료 최종 승인자: 홍보팀장
- 3월 회의 결정: 제품명은 '슬림밴드 3'으로 띄어 씀</div>
      <ul>
        <li>규칙은 지침, 근거 자료는 지식 기반, 반복 절차는 스킬, 회의에서 정한 사항은 메모리. 같은 프로젝트라도 내용의 종류가 위치를 정함</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"짝 연결 원칙(pairing rule), 프로젝트 분리와 공유",
     html:`<h4>① 짝 연결 원칙</h4>
      <ul>
        <li>하나의 필요를 행동 규칙(지침 또는 스킬)과 그 규칙이 쓰는 자료(지식 기반)에 함께 연결하는 원칙. 둘 중 하나만 있으면 작동하지 않음</li>
        <li>규칙만 있는 경우: "공식 자료를 근거로 답할 것"이라고 적었지만 근거 문서가 없음. 인용할 자료가 없음</li>
        <li>자료만 있는 경우: 자주 묻는 질문 파일은 올렸지만 사용 규칙이 없음. 어떤 답은 파일을 쓰고 어떤 답은 안 씀</li>
        <li>스킬도 같음: 보고서 서식 절차(스킬)는 그 절차가 따르는 브랜드 가이드(지식 기반)와 짝</li>
      </ul>
      <div class="sample bad"><span class="sl">예시 · 바꾸기 전 (사내 복지 문의 프로젝트)</span>지침: "직원 문의에는 회사 규정을 근거로 답하고 조항 번호를 밝힐 것"
지식 기반: (비어 있음)</div>
      <div class="sample good"><span class="sl">예시 · 바꾼 후</span>지침: "직원 문의에는 지식 기반의 규정 파일을 근거로 답하고 조항 번호를 밝힐 것. 파일에 없는 내용이면 '규정에 해당 조항 없음, 인사팀 확인 필요'로 답할 것"
지식 기반: 취업규칙_2026.pdf, 복리후생규정_2026.pdf</div>
      <h4>② 고객·업무별 프로젝트 분리</h4>
      <ul>
        <li>경쟁 관계인 두 고객사의 기밀이 섞이면 안 되는 경우: 고객사마다 별도 프로젝트</li>
        <li>프로젝트 메모리는 프로젝트 경계를 따라 분리. 고객사 A 프로젝트의 결정이 고객사 B 프로젝트 대화에 나오지 않음</li>
        <li>해결책이 아닌 것
          <ul>
            <li>한 프로젝트에서 프롬프트로 조심하기</li>
            <li>메모리를 계정 전체에서 끄기</li>
            <li>고객사마다 모델 등급을 다르게 쓰기</li>
          </ul>
        </li>
      </ul>
      <h4>③ 프로젝트 공유</h4>
      <ul>
        <li>Team·Enterprise 플랜: 권한을 정해 프로젝트를 팀원과 공유 가능. 소속 조직에서 쓸 수 있는지는 관리자에게 확인</li>
        <li>같은 고객을 맡은 팀원들이 같은 지침과 지식 기반에서 일하게 되어 사람마다 결과가 다른 문제가 줄어듦</li>
        <li>팀 전체가 따라야 할 결정은 지침이나 지식 기반에 기록. 팀원 누구나 같은 문구로 읽고 확인 가능</li>
        <li>공식 준비 강좌 모듈 7도 여러 사람이 의지할 규칙은 메모리보다 지침이나 스킬 같은 설정에 두라고 권함</li>
      </ul>
      <h4>④ 프로젝트를 만들 시점</h4>
      <div class="flow"><span class="nd">① 반복되는가<small>매주·매월 같은 작업</small></span><span class="ar">+</span><span class="nd">② 배경이 매번 같은가<small>같은 자료·규칙을 붙여넣음</small></span><span class="ar">+</span><span class="nd">③ 형식이 일정한가<small>같은 양식의 결과물</small></span><span class="ar">→</span><span class="nd hot">2개 이상 "예"<small>프로젝트 구성</small></span></div>
      <ul>
        <li>세 질문은 순서 없이 함께 확인. "예"가 하나 이하면 일반 대화로 충분</li>
        <li>설정에 든 시간은 보통 두세 번의 대화 안에 회수 ([[PART 03 CH 1|p1c1]])</li>
      </ul>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"설정 위치 선택 기준",
     html:`__MAP:setup__
      <h4>① 판단 순서</h4>
      <div class="flow"><span class="nd">① 반복 확인<small>무엇을 매번 다시 주는가</small></span><span class="ar">→</span><span class="nd">② 내용 분류<small>규칙·사실·절차·결정</small></span><span class="ar">→</span><span class="nd">③ 위치 배치<small>지침·지식 기반·스킬·메모리</small></span><span class="ar">→</span><span class="nd">④ 짝 점검<small>규칙과 자료가 함께 있는가</small></span></div>
      <ul>
        <li>내용이 규칙, 사실, 절차, 진행 중 결정 중 무엇인지 분류하면 설정 위치가 하나로 좁혀짐</li>
      </ul>
      <h4>② 상황별 선택</h4>
      <div class="tbl"><table>
        <tr><th>상황</th><th>선택</th><th>이유</th></tr>
        <tr><td>매번 같은 어조, 형식, 검증 요청을 입력</td><td>지침</td><td>모든 대화에 자동 적용</td></tr>
        <tr><td>매번 같은 문서, 정책, 가이드를 붙여넣음</td><td>지식 기반</td><td>다시 올리지 않고 참조</td></tr>
        <tr><td>여러 단계 서식 작업을 매번 손으로 지시</td><td>스킬</td><td>한 번 만들어 여러 프로젝트에서 재사용</td></tr>
        <tr><td>회의에서 정한 결정과 승인자가 다음 대화에 이어져야 함</td><td>프로젝트 메모리</td><td>프로젝트 안의 연속성 담당</td></tr>
        <tr><td>규칙과 그 규칙이 쓰는 자료가 함께 필요</td><td>두 위치에 함께 설정</td><td>하나만으로는 작동하지 않음</td></tr>
        <tr><td>경쟁 관계 고객사의 자료와 결정이 섞이면 안 됨</td><td>고객사별 프로젝트</td><td>메모리 분리가 프로젝트 경계를 따름</td></tr>
        <tr><td>같은 고객을 맡은 팀원들이 같은 기준으로 일해야 함</td><td>프로젝트 공유. 조직에서 허용된 경우</td><td>모두 같은 기준선에서 시작</td></tr>
        <tr><td>일회성 질문. 다시 쓸 일 없음</td><td>일반 대화</td><td>설정 시간을 회수할 기회 없음</td></tr>
      </table></div>
      <h4>③ 자주 틀리는 내용</h4>
      <div class="mis">
        <div class="mi"><p class="mx">✗ 여러 단계 절차를 지침에 길게 적음</p><p><b>틀린 이유</b> 단계가 빠지고 수정이 어려워짐</p><p class="mo"><b>맞는 선택</b> 절차는 스킬로</p></div>
        <div class="mi"><p class="mx">✗ 행동 규칙을 참고 문서로 올림</p><p><b>틀린 이유</b> 매 대화에 적용된다는 보장이 없음</p><p class="mo"><b>맞는 선택</b> 규칙은 지침에</p></div>
        <div class="mi"><p class="mx">✗ 브랜드 색상 코드 같은 고정 사실을 메모리에 맡김</p><p><b>틀린 이유</b> 메모리는 매번 정확히 떠올린다는 보장이 없고 바뀌지 않는 사실에 맞지 않음</p><p class="mo"><b>맞는 선택</b> 고정 사실은 지식 기반에</p></div>
        <div class="mi"><p class="mx">✗ 규칙만 쓰고 근거 문서를 안 올리거나, 문서만 올리고 사용 규칙을 안 씀</p><p><b>틀린 이유</b> 짝이 맞지 않아 작동하지 않음</p><p class="mo"><b>맞는 선택</b> 규칙과 자료를 함께 설정</p></div>
        <div class="mi"><p class="mx">✗ 기밀 분리를 "다른 고객사 정보는 무시할 것" 같은 문구로 해결</p><p><b>틀린 이유</b> 문구는 통제 수단이 아님</p><p class="mo"><b>맞는 선택</b> 고객사별 프로젝트</p></div>
        <div class="mi"><p class="mx">✗ 설정 문제를 모델 등급 변경으로 해결</p><p><b>틀린 이유</b> 빠진 설정은 모델을 바꿔도 그대로</p><p class="mo"><b>맞는 선택</b> 내용을 분류해 맞는 설정 위치에 배치</p></div>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Weekly social posts", ts:"5.1",
     q:`A marketing manager at a skincare brand drafts weekly social media posts with Claude. Every Monday she opens a new chat and pastes the brand voice guide, a list of claims the legal team has banned, and the post format. Two teammates do the same with slightly different copies of these materials, and their posts no longer sound alike. Their workspace lets team members share a Project. What is the MOST appropriate next step?`,
     ko:`한 스킨케어 브랜드의 마케팅 매니저가 Claude로 매주 SNS 게시물 초안을 작성함. 매주 월요일 새 대화를 열고 브랜드 어조 가이드, 법무팀이 금지한 표현 목록, 게시물 형식을 붙여넣음. 팀원 두 명도 같은 방식으로 일하지만 각자 조금씩 다른 버전의 자료를 쓰고 있어 게시물 어조가 서로 달라짐. 이 팀의 워크스페이스에서는 팀원끼리 프로젝트를 공유할 수 있음. 가장 적절한 다음 단계는 무엇인가?`,
     opts:[
       {t:`Set up one shared Project: put the voice and format rules in its instructions and upload the guide and banned-claims list as files.`, ko:`공유 프로젝트 하나를 만들어 어조·형식 규칙은 지침에 넣고, 가이드와 금지 표현 목록은 파일로 올리기`, ok:true},
       {t:`Save the strongest version of the prompt in a shared document so every teammate pastes identical text into a new chat each week.`, ko:`가장 잘 된 프롬프트를 공유 문서에 저장해 팀원 모두가 매주 같은 문구를 새 대화에 붙여넣게 하기`},
       {t:`Have each teammate ask Claude to remember the brand voice from their own copy of the guide, so they can stop pasting it.`, ko:`팀원마다 자기가 가진 가이드 사본을 근거로 Claude에게 브랜드 어조를 기억해 달라고 요청해 붙여넣기를 그만두기`},
       {t:`Move the whole team to the most capable model, which should hold the brand voice more steadily even without the guide being pasted.`, ko:`팀 전체를 가장 성능 높은 모델로 바꿔 가이드를 붙여넣지 않아도 어조가 일정하게 유지되게 하기`}
     ],
     explain:{ good:`같은 자료와 규칙을 여러 사람이 매주 반복 입력하고, 사람마다 결과가 달라지는 상황임. 어조·형식 같은 행동 규칙은 지침에, 가이드와 금지 표현 목록 같은 참고 자료는 지식 기반에 두면 누가 대화를 열어도 같은 기준에서 시작함. 공유 프로젝트이므로 자료 버전도 하나로 통일됨.`,
       wrongs:[
         `<b>B:</b> 문구는 통일되지만 매주 붙여넣는 반복은 그대로임. 누군가 붙여넣기를 잊거나 옛 문서를 쓰면 다시 결과가 달라짐.`,
         `<b>C:</b> 각자 다른 버전의 가이드를 근거로 기억시키므로 어조가 달라지는 원인이 그대로 남음. 금지 표현 목록과 형식도 한 버전으로 모이지 않음.`,
         `<b>D:</b> 모델을 바꿔도 Claude가 브랜드 가이드 내용을 알게 되지는 않음. 문제는 맥락이 설정되어 있지 않은 것임.`
       ]},
     principle:"원칙 ④ 반복 맥락의 설정화",
     hint:`누가, 얼마나 자주, 무엇을 반복해서 붙여넣고 있는지 확인할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[
         {t:`여러 사람이 같은 규칙과 자료를 매주 반복 입력하고 있어 설정으로 옮길 대상임`, ok:true},
         {t:`프로젝트가 공식 가이드에서 권장하는 기능이라서`},
         {t:`상위 모델일수록 브랜드 어조를 스스로 더 잘 알기 때문에`},
         {t:`팀원마다 다른 모델 등급을 써서 어조가 달라졌기 때문에`}
       ],
       explain:`반복 입력과 사람마다 다른 결과는 맥락을 설정으로 옮기라는 신호임. 규칙은 지침, 참고 자료는 지식 기반으로 나눠 넣는 것이 해법임.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Two competing clients", ts:"5.1",
     q:`A consultant advises two retail chains that compete in the same market. To save time, she keeps all work for both clients in a single Project and starts each prompt by naming the client. Last week a draft for one client mentioned a pricing assumption that only the other client had shared in confidence. What is the MOST appropriate change?`,
     ko:`한 컨설턴트가 같은 시장에서 경쟁하는 유통 체인 두 곳에 자문함. 시간을 아끼려고 두 고객사 업무를 한 프로젝트에서 모두 처리하고, 프롬프트 첫머리에 고객사 이름을 적음. 지난주 한 고객사용 초안에 다른 고객사만 기밀로 공유한 가격 가정이 들어감. 가장 적절한 변경은 무엇인가?`,
     opts:[
       {t:`Give each client its own Project, so files, instructions and project memory for one stay out of the other's conversations.`, ko:`고객사마다 별도 프로젝트를 만들어 한쪽의 파일·지침·프로젝트 메모리가 다른 쪽 대화에 쓰이지 않게 하기`, ok:true},
       {t:`Keep the single Project and add a firm line to every prompt telling Claude to ignore anything learned about the other client.`, ko:`프로젝트는 하나로 두고 모든 프롬프트에 다른 고객사 정보는 무시하라는 문장을 넣기`},
       {t:`Turn off Memory for the entire account, so that no decision from any earlier conversation can appear in later drafts for either client.`, ko:`계정 전체의 메모리를 꺼서 어떤 이전 대화의 결정도 두 고객사의 이후 초안에 나타나지 않게 하기`},
       {t:`Run one client's work on Opus and the other's on Sonnet, so the two workstreams are never handled by the same model.`, ko:`한 고객사는 Opus, 다른 고객사는 Sonnet으로 처리해 두 업무가 같은 모델에서 처리되지 않게 하기`}
     ],
     explain:{ good:`기밀이 섞이면 안 되는 두 업무는 구조적으로 분리해야 함. 고객사별로 프로젝트를 나누면 지침과 지식 기반이 따로 관리되고, 프로젝트 메모리도 프로젝트 경계를 따라 분리됨. 프롬프트 문구로 조심하는 방식은 한 번만 빠뜨려도 지켜지지 않으므로 통제 수단이 아님.`,
       wrongs:[
         `<b>B:</b> 같은 프로젝트 안에 두 고객사의 자료와 결정이 함께 있는 상태는 그대로임. "무시하라"는 문장은 분리 장치가 아님.`,
         `<b>C:</b> 메모리를 끄면 정상적인 연속성까지 잃음. 같은 프로젝트의 지침과 파일에 두 고객사 자료가 섞인 문제도 해결되지 않음.`,
         `<b>D:</b> 모델 등급은 정보 분리와 관계가 없음. 어떤 모델을 쓰든 같은 프로젝트의 자료를 참조함.`
       ]},
     principle:"원칙 ⑤ 정책·사람 판단 우선",
     hint:`두 고객사의 파일, 지침, 기억된 결정이 지금 어디에 함께 놓여 있는지 볼 것.`}
  ]},

  /* ================= CH 2 업로드 지식·커넥터 관리 ================= */
  { id:"p5c2", ch:"CH 2", obj:"5.2", title:"업로드 자료와 커넥터 관리", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"지식 기반 파일 관리",
     html:`<h4>① 이전 버전 문서(superseded document)</h4>
      <ul>
        <li>새 버전이 나와 더 이상 기준이 아닌 문서</li>
        <li>지식 기반은 올린 파일을 그대로 참조. 같은 문서의 여러 버전이 함께 있으면 이전 버전을 인용할 수 있음</li>
        <li>직접 올린 파일은 올린 시점의 내용 그대로. 원본이 개정되면 새 파일을 올리고 이전 파일 삭제</li>
        <li>비공개 프로젝트에서 Google Drive 커넥터로 추가한 Google Docs는 Drive의 최신 내용과 동기화 (<a href="https://support.claude.com/ko/articles/10166901" target="_blank" rel="noopener">도움말 ↗</a>)</li>
        <li>이전 버전에서 나온 수치는 그럴듯해서 검토자도 놓치기 쉬움. 오류 표시도 없음</li>
        <li>어떤 파일이 기준인지는 사람이 관리</li>
      </ul>
      <h4>② 파일 관리 규칙</h4>
      <ul>
        <li>새 버전을 올리면 이전 버전은 같은 날 삭제</li>
        <li>한 주제에는 현재 파일 하나만</li>
        <li>파일명에 기준 시점 표기. 예: 휴가규정_2026-03개정.pdf</li>
        <li>초안과 검토본은 올리지 않음. 확정본만</li>
        <li>프로젝트 목적과 관계없는 파일은 올리지 않음</li>
        <li>올리기 전에 민감도 확인. 고객 이름, 연락처 같은 개인 식별 정보가 있으면 조직 정책부터 확인 ([[PART 06 CH 2|p6c2]])</li>
      </ul>
      <div class="sample bad"><span class="sl">예시 · 바꾸기 전 (인사팀 복리후생 문의 프로젝트의 파일 목록)</span>휴가규정_2025.pdf
휴가규정_2026_개정.pdf
휴가규정_2026_개정_검토중_v2.docx
복지포인트_안내_2024.pdf
복지포인트_안내_최종.pdf
신입사원_OT자료_마케팅팀.pptx
결과: "미사용 휴가는 최대 5일까지 이월 가능"(2025년 기준)이라고 답함</div>
      <div class="sample good"><span class="sl">예시 · 바꾼 후</span>휴가규정_2026-03개정.pdf
복지포인트_안내_2026.pdf
이전 버전, 검토본, 관계없는 파일은 삭제. 개정 이력은 프로젝트 밖 문서 보관함에서 관리</div>
      <ul>
        <li>주제마다 현재 파일이 하나씩만 있어 이전 수치가 나올 여지가 없음</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"커넥터의 연결 범위와 기능 범위(capability boundary)",
     html:`<h4>① 파일 업로드와 커넥터</h4>
      <ul>
        <li>커넥터: 사용자가 승인한 외부 서비스(Google Drive, Gmail 등)에 Claude가 접근하게 하는 연결</li>
        <li>개인 플랜은 사용자가 연결과 해제를 관리. Team·Enterprise는 소유자가 조직에 커넥터를 먼저 켜야 하고, 허용할 동작도 조직 단위로 정할 수 있음 (<a href="https://support.claude.com/ko/articles/11176164" target="_blank" rel="noopener">도움말 ↗</a>)</li>
        <li>Claude는 사용자 본인에게 허용된 범위의 자료만 볼 수 있음</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>구분</th><th>파일 업로드(지식 기반)</th><th>커넥터</th></tr>
        <tr><td>자료 위치</td><td>프로젝트 안에 올린 사본</td><td>원래 서비스(Drive, Gmail)</td></tr>
        <tr><td>내용 갱신</td><td>새 파일을 다시 올려야 함</td><td>원래 서비스에 있는 자료를 찾아 읽음</td></tr>
        <tr><td>맞는 자료</td><td>자주 바뀌지 않는 기준 문서</td><td>계속 쌓이는 메일, 공유 문서</td></tr>
        <tr><td>관리할 것</td><td>남길 파일 선택, 이전 버전 삭제</td><td>연결 대상, 가능한 동작, 추가 경로</td></tr>
      </table></div>
      <h4>② 필요한 범위만 연결</h4>
      <ul>
        <li>연결 가능한 모든 서비스를 기본으로 켜지 않음. 작업마다 필요한 것만 골라 연결</li>
        <li>최소 권한(least privilege): 일을 해낼 수 있는 가장 좁은 접근만 줌. 작업이 바뀌면 다시 판단</li>
        <li>"맥락이 많을수록 좋다"는 이유로 메일함과 캘린더까지 연결하면 노출 범위만 넓어짐</li>
      </ul>
      <div class="sample"><span class="sl">예시 · 작업별 커넥터 점검표 (고객지원팀 주간 문의 요약)</span>작업: 지난주 고객 문의 메일 요약, 반복 문의 상위 5개 정리
필요한 서비스: Gmail (고객지원 공용 메일함 검색·읽기)
필요 없는 서비스: Google Drive 전체, 개인 캘린더
역할 분담: 메일 검색과 요약 초안은 Claude, 요약 검토와 공지 발송은 담당자
연결 전 확인: 승인된 커넥터인가, 이 커넥터로 무엇을 할 수 있는가</div>
      <h4>③ 기능 범위</h4>
      <ul>
        <li>커넥터마다, 조직 설정마다 정해진 할 수 있는 동작의 한계</li>
        <li>예: Gmail 커넥터는 검색·읽기뿐 아니라 발송·답장·전달도 가능. 기본값은 동작마다 승인 요청이며, Team·Enterprise 소유자는 승인 없이 실행하는 것을 막거나 커넥터 자체를 끌 수 있음 (<a href="https://support.claude.com/ko/articles/10166901" target="_blank" rel="noopener">도움말 ↗</a>)</li>
        <li>실제 범위는 커넥터 디렉터리 페이지와 조직 설정에서 확인</li>
        <li>범위 밖 동작을 기대하면 분명한 오류 메시지 대신 헷갈리는 실패가 생길 수 있음. 버그처럼 보여 엉뚱한 팀에 보고되기도 함</li>
        <li>커넥터로 업무 흐름을 만들기 전에 할 수 있는 일부터 확인. 할 수 없는 단계는 사람이 맡도록 설계</li>
      </ul>
      <h4>④ 커넥터 추가 경로</h4>
      <ul>
        <li>공식 준비 강좌가 소개한 현장 사례: 커넥터 추가 화면에서 눈에 띄는 경로가 조직이 검증한 목록이 아니라 공개 디렉터리(public directory)로 이어질 수 있음</li>
        <li>이름이 비슷한 다른 제공자의 커넥터를 연결할 위험</li>
        <li>관리자가 있는 환경(Team·Enterprise)에서는 승인된 커넥터와 추가 경로를 관리자에게 먼저 확인</li>
        <li>실제 커넥터 목록과 추가 경로는 제품 화면과 관리자에게 확인</li>
      </ul>
      <div class="sample"><span class="sl">예시 · 커넥터 추가 전 관리자 확인 요청 (사내 메신저)</span>[확인 요청] Google Drive 커넥터 연결 전 문의
- 용도: 마케팅팀 캠페인 폴더의 기획 문서 검색·요약
- 확인 1: 조직이 승인한 Google Drive 커넥터의 정확한 이름과 제공자
- 확인 2: 그 커넥터를 추가하는 승인된 경로 (공개 디렉터리를 거치지 않는 경로)
- 확인 3: 이 커넥터로 가능한 동작 (검색, 읽기, 파일 수정·이동 가능 여부)
- 연결 범위: 캠페인 업무에 필요한 범위만 연결 예정</div>
      <ul>
        <li>세 가지 확인이 끝나야 Claude와 사람의 역할을 정할 수 있음. 확인 3의 답이 "검색·읽기만 가능"이면 파일 정리 단계는 처음부터 사람의 작업으로 설계</li>
      </ul>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"업로드 자료·커넥터 관리 기준",
     html:`__MAP:setup__
      <h4>① 커넥터 사용 전 확인 순서</h4>
      <div class="flow"><span class="nd">① 필요한 서비스 정하기<small>이 작업에 무엇이 필요한가</small></span><span class="ar">→</span><span class="nd">② 승인 경로 확인<small>조직이 승인한 커넥터인가</small></span><span class="ar">→</span><span class="nd">③ 기능 범위 확인<small>검색·읽기·작성·발송 중 무엇이 되는가</small></span><span class="ar">→</span><span class="nd">④ 업무 흐름 설계<small>안 되는 단계는 사람이 맡음</small></span></div>
      <ul>
        <li>판단 대상: 파일은 "어떤 버전을 남기는가", 커넥터는 "연결 전에 무엇을 확인하는가"</li>
      </ul>
      <h4>② 상황별 선택</h4>
      <div class="tbl"><table>
        <tr><th>상황</th><th>선택</th><th>이유</th></tr>
        <tr><td>정책 개정판을 받음</td><td>새 파일 추가 후 이전 버전 삭제</td><td>두 버전이 함께 있으면 이전 것이 인용될 수 있음</td></tr>
        <tr><td>초안과 검토본도 참고로 올리고 싶음</td><td>확정본만 업로드</td><td>초안 문구가 결과에 섞임</td></tr>
        <tr><td>계속 쌓이는 메일이나 공유 문서를 참조해야 함</td><td>해당 서비스의 커넥터</td><td>매번 파일을 올리지 않아도 됨</td></tr>
        <tr><td>"맥락이 많을수록 좋다"며 모든 서비스 연결을 제안받음</td><td>이 작업에 필요한 서비스만 연결</td><td>접근 범위는 작업에 비례</td></tr>
        <tr><td>커넥터로 하려던 동작이 오류 없이 안 됨</td><td>기능 범위 확인. 범위 밖이면 그 단계는 사람이 맡음</td><td>버그 신고나 모델 교체로 해결되지 않음</td></tr>
        <tr><td>추가 화면에 이름이 비슷한 커넥터가 여러 개</td><td>관리자에게 승인 목록과 경로 확인</td><td>공개 디렉터리의 다른 커넥터를 연결할 위험</td></tr>
        <tr><td>올릴 파일이나 연결할 메일함에 개인정보가 있음</td><td>정책 확인 후 비식별 처리 또는 승인 경로 사용</td><td>업로드 전에 민감도를 먼저 분류 ([[PART 06 CH 2|p6c2]])</td></tr>
      </table></div>
      <h4>③ 자주 틀리는 내용</h4>
      <div class="mis">
        <div class="mi"><p class="mx">✗ 새 버전만 올리고 이전 버전을 그대로 둠</p><p><b>틀린 이유</b> 두 버전이 함께 있어 이전 수치가 인용될 수 있음</p><p class="mo"><b>맞는 선택</b> 새 파일 추가와 이전 버전 삭제를 한 번에</p></div>
        <div class="mi"><p class="mx">✗ "새 파일을 우선할 것"이라는 지시로 버전 충돌 해결</p><p><b>틀린 이유</b> 지시는 이전 파일 인용을 확실히 막지 못함</p><p class="mo"><b>맞는 선택</b> 이전 버전 파일 삭제</p></div>
        <div class="mi"><p class="mx">✗ 기대한 동작이 안 되자 버그로 판단해 IT에 신고</p><p><b>틀린 이유</b> 커넥터의 기능 범위 밖일 수 있음</p><p class="mo"><b>맞는 선택</b> 기능 범위 확인 후 그 단계는 사람이 맡도록 설계</p></div>
        <div class="mi"><p class="mx">✗ 공개 목록에서 이름이 비슷한 커넥터를 추가</p><p><b>틀린 이유</b> 조직이 승인하지 않은 제공자의 커넥터일 수 있음</p><p class="mo"><b>맞는 선택</b> 관리자에게 승인 목록과 경로 확인</p></div>
        <div class="mi"><p class="mx">✗ 나중을 대비해 모든 서비스를 미리 연결</p><p><b>틀린 이유</b> 노출 범위만 넓어짐</p><p class="mo"><b>맞는 선택</b> 작업에 필요한 서비스만 연결</p></div>
        <div class="mi"><p class="mx">✗ "민감 정보는 기억하지 말 것"을 지침에 적고 그대로 연결</p><p><b>틀린 이유</b> 지시는 데이터 통제 수단이 아님</p><p class="mo"><b>맞는 선택</b> 정책 확인, 비식별 처리, 연결 범위 제한</p></div>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Leave policy FAQ", ts:"5.2",
     q:`An HR coordinator maintains a Project that drafts answers to employee benefit questions. Last month she uploaded the revised 2026 leave policy, and the 2025 version is still in the Project's files. Today a draft FAQ stated the old limit on carrying over unused leave days. The figure looked plausible, so nobody noticed until a manager flagged it. What should she do FIRST?`,
     ko:`한 HR 코디네이터가 직원 복리후생 문의 답변 초안을 만드는 프로젝트를 관리함. 지난달 2026년 개정 휴가 규정을 올렸고, 2025년 버전도 프로젝트 파일에 그대로 있음. 오늘 FAQ 초안에 미사용 휴가 이월 한도가 예전 기준으로 적힘. 그럴듯한 수치라 관리자가 지적하기 전까지 아무도 알아채지 못함. 가장 먼저 해야 할 일은 무엇인가?`,
     opts:[
       {t:`Remove the 2025 policy from the Project so only the current version remains, then regenerate the FAQ and check its figures.`, ko:`2025년 규정을 프로젝트에서 삭제해 현재 버전만 남긴 뒤, FAQ를 다시 만들고 수치를 확인하기`, ok:true},
       {t:`Tell Claude in the chat to prefer the newer file whenever two policy documents disagree, and keep both files for reference.`, ko:`두 규정 문서가 다르면 새 파일을 우선하라고 대화에서 지시하고 두 파일은 참고용으로 남겨 두기`},
       {t:`Upload the 2026 policy a second time so that the current rules outweigh the older file when Claude looks for an answer.`, ko:`2026년 규정을 한 번 더 올려 Claude가 답을 찾을 때 현재 규정의 비중이 커지게 하기`},
       {t:`Ask Claude to rate its confidence in each figure in the FAQ and re-check only the ones it marks as uncertain.`, ko:`FAQ의 수치마다 Claude에게 확신 정도를 매기게 하고 불확실하다고 표시한 것만 다시 확인하기`}
     ],
     explain:{ good:`같은 정책의 두 버전이 함께 있으면 Claude가 낡은 쪽을 근거로 인용할 수 있음. 구버전을 지우는 것이 원인을 없애는 조치임. 이미 만든 초안은 다시 만든 뒤 수치를 원문과 대조해 확인함.`,
       wrongs:[
         `<b>B:</b> 이번 대화에만 적용되는 지시이고 구버전은 계속 남음. 다음 대화나 다른 사람의 대화에서 같은 오류가 다시 나올 수 있음.`,
         `<b>C:</b> 같은 파일을 두 번 올리면 지식 기반이 더 복잡해질 뿐 구버전 인용 가능성은 그대로임.`,
         `<b>D:</b> Claude의 자기 평가는 정확성의 근거가 아님. 이번 오류도 그럴듯해서 확신 있게 쓰인 수치였음.`
       ]},
     principle:"원칙 ④ 반복 맥락의 설정화",
     hint:`초안에 들어간 예전 수치가 어디에서 왔을지부터 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[
         {t:`같은 정책의 두 버전이 지식 기반에 함께 있어 낡은 쪽이 인용될 수 있음`, ok:true},
         {t:`최신 파일만 남기는 것이 일반적인 정석이라서`},
         {t:`파일이 두 개 이상이면 Claude가 업로드 파일을 전혀 읽지 못하기 때문에`},
         {t:`Claude는 항상 가장 먼저 올린 파일만 참조하기 때문에`}
       ],
       explain:`오류의 출처는 지식 기반에 남은 구버전 파일임. 원인을 지워야 같은 오류가 반복되지 않음.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Replies that never send", ts:"5.2",
     q:`A customer support lead connected the team's mailbox to Claude so it can find related threads and draft replies to common questions. Her plan was for Claude to send the approved replies at the end of each day. The drafts appear, but nothing is ever sent and no clear error is shown. A teammate suggests filing a bug report with IT. What should the lead do FIRST?`,
     ko:`한 고객지원 리드가 팀 메일함을 Claude에 연결해 관련 메일 스레드를 찾고 자주 묻는 질문의 답장 초안을 쓰게 함. 계획은 승인된 답장을 매일 업무 종료 시점에 Claude가 발송하는 것이었음. 초안은 만들어지지만 발송은 한 번도 되지 않고 뚜렷한 오류 메시지도 없음. 팀원은 IT에 버그를 신고하자고 제안함. 리드가 가장 먼저 할 일은 무엇인가?`,
     opts:[
       {t:`Check what this mail connection is able to do; if sending is not allowed for this connection, keep sending as a step a person does.`, ko:`이 메일 연결이 할 수 있는 동작을 확인하고, 이 연결에서 발송이 허용되지 않는다면 발송은 사람이 하는 단계로 두기`, ok:true},
       {t:`File the bug report with IT and attach screenshots of the replies that were drafted but never sent, so they can reproduce it.`, ko:`IT에 버그를 신고하고 초안만 만들어지고 발송되지 않은 답장의 화면을 첨부해 재현할 수 있게 하기`},
       {t:`Remove the connection and add a similar mail connector from the public listing that advertises sending as a feature.`, ko:`연결을 해제하고 공개 목록에서 발송 기능을 내세운 비슷한 메일 커넥터를 추가하기`},
       {t:`Switch to a more capable model, since the current one may be ignoring the end-of-day sending instruction in the Project.`, ko:`현재 모델이 업무 종료 시 발송 지시를 무시하고 있을 수 있으므로 더 성능 높은 모델로 바꾸기`}
     ],
     explain:{ good:`커넥터에는 할 수 있는 동작의 한계가 있음. 공식 강좌는 메일 커넥터가 검색·읽기는 되어도 발송은 되지 않을 수 있고, 이런 경계 밖 동작은 분명한 오류 대신 헷갈리는 실패로 보일 수 있다고 주의를 줌. 기능 범위를 먼저 확인하면 버그 신고가 필요한지, 워크플로를 바꿔야 하는지가 정해짐. 고객에게 나가는 발송을 사람이 맡으면 검토 관문도 함께 생김.`,
       wrongs:[
         `<b>B:</b> 원래 할 수 없는 동작이라면 버그 신고는 엉뚱한 팀의 시간을 쓰고 해결을 늦춤. 신고 전에 기능 범위부터 확인함.`,
         `<b>C:</b> 공개 목록의 비슷한 커넥터는 조직이 승인하지 않은 제공자일 수 있음. 추가 전에 관리자에게 승인 경로를 확인해야 함.`,
         `<b>D:</b> 모델은 커넥터가 할 수 없는 동작을 가능하게 만들지 못함. 원인 진단 없이 도구를 바꾸는 대응임.`
       ]},
     principle:"원칙 ⑥ 원인 진단 후 수정",
     hint:`기대한 동작이 그 연결이 원래 할 수 있는 일인지부터 생각할 것.`}
  ]},

  /* ================= CH 3 시스템 수준 지침 작성 ================= */
  { id:"p5c3", ch:"CH 3", obj:"5.3", title:"고정 지시 작성", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"고정 지시(persistent instructions): 설정에 한 번 적어 두어 모든 대화가 처음부터 따르는 지시",
     html:`<h4>① 프롬프트와 고정 지시</h4>
      <ul>
        <li>이 과정에서는 주로 프로젝트 지침을 가리킴</li>
        <li>요청하는 사람이 규칙을 기억하지 않아도 적용</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>구분</th><th>프롬프트</th><th>고정 지시</th></tr>
        <tr><td>쓰는 곳</td><td>대화 입력창</td><td>프로젝트 설정</td></tr>
        <tr><td>적용 범위</td><td>그 요청 한 번</td><td>그 프로젝트의 모든 대화</td></tr>
        <tr><td>담는 내용</td><td>이번 작업의 목표, 자료, 형식</td><td>매번 같은 검증 규칙, 형식, 어조</td></tr>
        <tr><td>기억하는 주체</td><td>요청하는 사람이 매번</td><td>설정에 한 번 기록</td></tr>
      </table></div>
      <h4>② 넣는 것과 넣지 않는 것</h4>
      <div class="tbl"><table>
        <tr><th>구분</th><th>내용</th></tr>
        <tr><td>검증 규칙</td><td>수치마다 출처 표시, 모르면 추측하지 말고 모른다고 쓰기, 자료에 없는 수치는 미확인 표시</td></tr>
        <tr><td>기본 형식</td><td>첫 줄 구성, 소제목 순서, 길이 상한</td></tr>
        <tr><td>어조</td><td>격식 수준, 호칭, 쓰지 않을 표현</td></tr>
        <tr><td>넣지 않음: 긴 참고 자료</td><td>지식 기반으로. 지침이 길어져 중요한 규칙을 찾기 어려워짐</td></tr>
        <tr><td>넣지 않음: 여러 단계 절차</td><td>스킬로. 한 줄 지시로 줄이면 단계가 빠짐</td></tr>
      </table></div>
      <ul>
        <li>미리 넣기: 프로젝트를 만들 때 용도를 예상해 넣음. 예: 고객 응대 프로젝트라면 첫 대화 전에 환불 금액·배송일 처리 규칙과 내부 용어 금지 규칙</li>
        <li>검증 규칙을 사고가 난 뒤에 추가하면 그 전 결과물은 이미 나간 상태</li>
      </ul>
      <div class="sample bad"><span class="sl">예시 · 바꾸기 전 (월간 SNS 성과 보고 프로젝트 지침이 3쪽으로 늘어난 상태)</span>- 보고서 독자는 경영진이므로 격식체로 쓸 것
- 채널 코드표: IG=인스타그램, YT=유튜브, NB=네이버 블로그 … (40줄)
- 작성 순서: 1) 채널별 데이터 정리 2) 전월 대비 증감 정리 3) 상위 게시물 3개 선정 4) 표 작성 5) 요약 3줄 6) 다음 달 제안
- 수치에는 출처 파일명을 표시할 것</div>
      <div class="sample good"><span class="sl">예시 · 바꾼 후 (세 위치로 분리)</span>[지침] 독자는 경영진, 격식체 사용. 수치마다 출처 파일명 표시. 자료에 없는 수치는 [미확인]
[지식 기반] 채널코드표_2026.xlsx
[스킬] 월간 SNS 성과 보고 작성 (6단계 절차)</div>
      <ul>
        <li>지침에는 세 줄의 규칙만 남음. 코드표가 바뀌면 파일만 교체하고, 절차는 스킬이 정해진 순서대로 수행</li>
      </ul>
      <h4>③ 설정 추가 원칙(configuration is additive)</h4>
      <ul>
        <li>Claude가 스스로 알아채지 않는 중요한 사실(새 제약, 선호, 배경)은 매번 말하지 않고 지침이나 메모리에 직접 추가</li>
        <li>예: "하반기 광고비 동결"이 정해지면 캠페인 기획 프로젝트 지침에 한 줄 추가</li>
      </ul>
      <div class="sample good"><span class="sl">예시 · 고정 지시 (온라인 가구몰 고객 문의 답변 초안 프로젝트)</span>[역할과 독자]
상담원이 고객에게 보낼 답변 초안을 작성. 독자는 일반 고객.
[형식]
1) 첫 문장에서 고객 질문에 바로 답할 것
2) 본문은 문단 3개 이하, 전체 300자 이내
3) 마지막 줄에 담당 부서와 연락 방법을 쓸 것
[어조]
- 존댓말을 쓰고 사과는 한 번만 할 것
- 내부 용어(상담 코드, 물류센터 약칭)는 쓰지 않을 것
[검증 규칙]
- 환불 금액과 배송일은 문의 본문이나 지식 기반에 있을 때만 쓸 것
- 근거가 없으면 [계정 확인 필요]로 표시하고 추측하지 않을 것
- 정책 문구를 인용하면 (출처: 파일명)을 붙일 것</div>
      <ul>
        <li>형식, 어조, 검증 규칙만 담음. 환불 정책 전문은 지식 기반 파일로 따로 올리고, 지침은 그 파일을 근거로 쓰라는 규칙만 둠</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"모호한 지시와 정밀한 지시",
     html:`<h4>① 모호한 지시의 문제</h4>
      <ul>
        <li>"전문적으로", "좋게", "정확하게", "최선을 다해" 같은 지시는 실패를 알리지 않음</li>
        <li>오류도 나지 않고 결과도 바뀌지 않아 효과가 없다는 사실을 알아채기 어려움</li>
        <li>두 사람 해석 기준: 서로 다른 두 사람이 같은 지시를 읽고 같은 결과를 떠올리는가. 해석이 갈리면 Claude의 결과도 대화마다 갈림</li>
      </ul>
      <h4>② 확인 가능한 규칙으로 바꾸기</h4>
      <div class="tbl"><table>
        <tr><th>모호한 표현</th><th>확인 가능한 규칙</th></tr>
        <tr><td>"전문적으로"</td><td>격식체 평서문, 감탄 표현과 이모지 없음</td></tr>
        <tr><td>"읽기 쉽게"</td><td>문단은 3문장 이하, 약어는 처음 나올 때 풀어 씀</td></tr>
        <tr><td>"정확하게"</td><td>수치마다 출처 표시, 자료에 없는 수치는 [미확인] 표시</td></tr>
        <tr><td>"요점 위주로"</td><td>첫 줄에 결론 한 문장, 결정 사항은 별도 목록</td></tr>
        <tr><td>"간결하게"</td><td>전체 500자 이내, 글머리표 5개 이하</td></tr>
      </table></div>
      <ul>
        <li>오른쪽 규칙은 결과를 보고 지켜졌는지 바로 확인 가능</li>
      </ul>
      <div class="sample bad"><span class="sl">예시 · 바꾸기 전 (주간 회의록 프로젝트 지침)</span>회의록을 전문적이고 깔끔하게 정리할 것. 중요한 내용은 빠뜨리지 말고 정확하게 쓸 것.</div>
      <div class="sample good"><span class="sl">예시 · 바꾼 후</span>1) 첫 줄: 이번 회의의 결론 한 문장
2) 소제목 3개를 이 순서로 고정: 결정 사항 / 담당자·기한 / 미결 사항
3) 각 항목은 한 줄로 씀
4) 약어는 처음 나올 때 풀어 씀. 예: CAC(고객 획득 비용)
5) 회의 기록에 없는 날짜와 수치는 쓰지 않고 [기록 없음]으로 표시
6) 담당자가 기록에 없으면 "담당자 미정"으로 표시</div>
      <ul>
        <li>누가 대화를 시작해도 같은 구조</li>
        <li>검토자는 6개 조건만 대조하면 됨</li>
        <li>5)와 6)은 기록에 없는 내용을 만들어 내는 문제도 함께 막음</li>
      </ul>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"고정 지시 작성 판단 기준",
     html:`__MAP:setup__
      <h4>① 작성 순서</h4>
      <div class="flow"><span class="nd">① 반복 요청 모으기<small>매번 다시 쓰는 문장</small></span><span class="ar">→</span><span class="nd">② 종류 나누기<small>규칙·자료·절차</small></span><span class="ar">→</span><span class="nd">③ 조건으로 쓰기<small>개수·길이·표시 방법·순서</small></span><span class="ar">→</span><span class="nd">④ 두 사람 해석 점검<small>같은 결과를 떠올리는가</small></span></div>
      <ul>
        <li>②에서 규칙만 지침에 남기고, 자료와 절차는 각자의 위치로</li>
      </ul>
      <h4>② 상황별 선택</h4>
      <div class="tbl"><table>
        <tr><th>상황</th><th>선택</th><th>이유</th></tr>
        <tr><td>매번 같은 검증 요청을 입력</td><td>지침에 검증 규칙으로 기록</td><td>요청자가 잊어도 모든 대화에 적용</td></tr>
        <tr><td>지침이 형용사로만 되어 있음</td><td>확인 가능한 조건으로 교체</td><td>모호한 지시는 효과 없이 지나감</td></tr>
        <tr><td>지침이 긴 참고 자료로 채워짐</td><td>자료는 지식 기반으로 이동</td><td>규칙이 잘 보이고 수정이 쉬워짐</td></tr>
        <tr><td>지침에 단계별 절차가 들어 있음</td><td>절차는 스킬로 분리</td><td>단계가 보존되고 여러 프로젝트에서 재사용</td></tr>
        <tr><td>새 제약(예산 동결, 승인자 변경)이 생김</td><td>지침이나 메모리에 직접 추가</td><td>Claude가 스스로 알 수 없음</td></tr>
        <tr><td>긴 대화 후반에 초반 지시를 따르지 않음</td><td>형식을 지침으로 고정하거나 요약 후 새 대화</td><td>컨텍스트 윈도우가 차면 앞부분이 요약될 수 있음 ([[PART 03 CH 4|p1c4]])</td></tr>
        <tr><td>예시 파일만 올리고 규칙은 없음</td><td>규칙을 지침에 추가</td><td>예시의 어떤 특징을 따를지 정해지지 않음</td></tr>
      </table></div>
      <ul>
        <li>정답은 대개 개수, 길이, 표시 방법, 순서 같은 확인 가능한 조건을 담은 선택지. 형용사와 다짐을 늘린 선택지는 길고 그럴듯해도 오답</li>
      </ul>
      <h4>③ 자주 틀리는 내용</h4>
      <div class="mis">
        <div class="mi"><p class="mx">✗ "더 꼼꼼하게", "최선을 다해" 같은 표현을 추가</p><p><b>틀린 이유</b> 두 사람이 같은 뜻으로 읽지 못해 결과가 바뀌지 않음</p><p class="mo"><b>맞는 선택</b> 개수, 길이, 표시 방법, 순서 같은 조건으로 작성</p></div>
        <div class="mi"><p class="mx">✗ 같은 지시를 대화마다 다시 붙여넣음</p><p><b>틀린 이유</b> 잊는 순간 빠지고 사람마다 다르게 붙여넣음</p><p class="mo"><b>맞는 선택</b> 지침에 한 번 기록</p></div>
        <div class="mi"><p class="mx">✗ 예시 파일만 올리고 규칙은 쓰지 않음</p><p><b>틀린 이유</b> 예시의 어떤 특징을 따를지 정해지지 않음</p><p class="mo"><b>맞는 선택</b> 따를 특징을 지침에 규칙으로 기록</p></div>
        <div class="mi"><p class="mx">✗ 팀이 함께 지켜야 할 검증 규칙을 메모리에 맡김</p><p><b>틀린 이유</b> 메모리는 매번, 모든 팀원에게 적용된다는 보장이 없음</p><p class="mo"><b>맞는 선택</b> 누구나 읽고 확인할 수 있는 지침에 기록</p></div>
        <div class="mi"><p class="mx">✗ "개인정보는 기억하지 말 것" 같은 지시를 데이터 통제 수단으로 여김</p><p><b>틀린 이유</b> 지시는 데이터가 전송되는 것을 막지 못함</p><p class="mo"><b>맞는 선택</b> 정책 확인과 비식별 처리 ([[PART 06 CH 2|p6c2]])</p></div>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Meeting minutes rules", ts:"5.3",
     q:`An operations team uses a Project to turn meeting notes into minutes. Its only instruction reads: "Write clear, professional, and accurate minutes." The minutes come back in a different structure each week, and twice they listed a deadline that nobody had agreed in the meeting. Which revision to the Project setup is MOST likely to fix both problems?`,
     ko:`한 운영팀이 회의 메모를 회의록으로 정리하는 프로젝트를 씀. 지침은 "명료하고 전문적이며 정확한 회의록을 작성할 것" 한 줄뿐임. 회의록 구조가 매주 다르게 나오고, 회의에서 합의하지 않은 마감일이 두 번 적힘. 두 문제를 모두 고칠 가능성이 가장 높은 프로젝트 설정 수정은 무엇인가?`,
     opts:[
       {t:`Replace it with fixed headings for decisions, owners and due dates, plus a rule to write "[not in notes]" for any date not recorded.`, ko:`결정 사항·담당자·기한 소제목을 고정하고, 메모에 없는 날짜는 "[메모에 없음]"으로 쓰는 규칙으로 바꾸기`, ok:true},
       {t:`Keep the sentence and add "Be extremely careful, thorough, and precise, and double-check every single detail before you finish."`, ko:`기존 문장을 두고 "매우 신중하고 꼼꼼하고 정밀하게, 마치기 전에 모든 세부를 다시 확인할 것"을 추가하기`},
       {t:`Paste the same instruction at the start of every meeting's chat, so Claude sees it more recently than the Project setting.`, ko:`같은 지시를 회의마다 대화 첫머리에 붙여넣어 Claude가 프로젝트 설정보다 최근에 보게 하기`},
       {t:`Upload three well-formatted past minutes as example files and leave the instruction as it is, since examples show the format.`, ko:`형식이 잘 된 과거 회의록 세 개를 예시 파일로 올리고, 예시가 형식을 보여 주므로 지침은 그대로 두기`}
     ],
     explain:{ good:`"명료하게", "정확하게" 같은 형용사는 실패를 알리지 않고 효과만 없음. 소제목 순서와 미기록 날짜 표시 방법처럼 확인 가능한 규칙은 누가 읽어도 같은 뜻이므로 매주 같은 구조가 나옴. 기록에 없는 날짜를 표시하게 하는 규칙은 만들어 낸 마감일 문제도 함께 막음.`,
       wrongs:[
         `<b>B:</b> 형용사를 더 붙여도 무엇을 어떻게 해야 하는지는 여전히 정해지지 않음. 길어졌을 뿐 같은 모호한 지시임.`,
         `<b>C:</b> 같은 모호한 지시를 반복하는 것이므로 결과가 바뀌지 않음. 매번 붙여넣는 수고만 늘어남.`,
         `<b>D:</b> 예시는 형식 참고는 되지만 규칙이 없으면 일관되게 따른다는 보장이 없음. 없는 날짜를 만들어 내는 문제도 다루지 못함.`
       ]},
     principle:"원칙 ① 요청의 구체화",
     hint:`지금 지침을 두 사람이 따로 읽었을 때 같은 회의록을 떠올릴지 생각할 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[
         {t:`형용사로 된 지시는 효과가 없으므로 누가 읽어도 같은 뜻인 확인 가능한 규칙이 필요함`, ok:true},
         {t:`지침은 길수록 공식 권장에 가까워지기 때문에`},
         {t:`Claude는 프로젝트 지침을 첫 대화에서만 읽기 때문에`},
         {t:`형식 문제는 모델 등급을 올려야 해결되기 때문에`}
       ],
       explain:`모호한 지시는 오류 없이 효과만 없음. 소제목, 표시 방법처럼 확인 가능한 조건을 쓰면 두 사람이 읽어도 같은 결과를 기대하게 됨.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Grant report reminders", ts:"5.3",
     q:`A nonprofit communications lead writes grant reports in a Project. At the start of every session she types two reminders: name the source file for each figure, and say when information is missing instead of guessing. While she was on leave, a colleague used the Project without those reminders, and a draft with an unsupported number nearly went to a funder. What is the MOST appropriate change?`,
     ko:`한 비영리단체 커뮤니케이션 리드가 프로젝트에서 보조금 보고서를 작성함. 세션을 시작할 때마다 두 가지를 입력함. 수치마다 출처 파일명을 밝힐 것, 정보가 없으면 추측하지 말고 없다고 쓸 것. 리드가 휴가 중일 때 동료가 이 문구 없이 프로젝트를 썼고, 근거 없는 수치가 든 초안이 후원 기관에 나갈 뻔함. 가장 적절한 변경은 무엇인가?`,
     opts:[
       {t:`Write both reminders into the Project's instructions, so every conversation follows them no matter who starts it.`, ko:`두 문구를 프로젝트 지침에 적어, 누가 대화를 시작하든 모든 대화가 따르게 하기`, ok:true},
       {t:`Write a short handover checklist for anyone covering her work, reminding them to type the two reminders at the start.`, ko:`업무를 대신 맡는 사람용 인수인계 체크리스트를 만들어 시작할 때 두 문구를 입력하라고 안내하기`},
       {t:`Upload a short document listing the two reminders to the Project's files, so Claude can refer to it when relevant.`, ko:`두 문구를 적은 짧은 문서를 프로젝트 파일로 올려 Claude가 관련 있을 때 참고하게 하기`},
       {t:`Add a final proofread for tone and grammar before any report goes to a funder, and leave the session prompts unchanged.`, ko:`보고서가 후원 기관에 나가기 전 어조·문법 최종 교정 단계를 추가하고 세션 프롬프트는 그대로 두기`}
     ],
     explain:{ good:`매번 입력하던 검증 규칙은 사람의 기억에 의존하므로, 입력을 잊는 순간 빠짐. 지침에 한 번 적어 두면 요청하는 사람이 누구든 모든 대화가 그 규칙을 이어받음. 사람 검토도 여전히 필요하며, 규칙이 설정에 있어야 검토자가 확인할 출처 표시도 매번 남음.`,
       wrongs:[
         `<b>B:</b> 여전히 사람이 기억해서 입력해야 함. 이번 사고가 난 원인인 기억 의존 구조가 그대로임.`,
         `<b>C:</b> 두 문구는 모든 대화에 적용할 행동 규칙임. 참고 문서로 올리면 매 대화에 적용된다는 보장이 없음. 규칙은 지침, 사실 자료는 지식 기반에 둠.`,
         `<b>D:</b> 어조·문법 교정은 근거 없는 수치를 잡지 못함. 검토 대상이 위험과 맞지 않음.`
       ]},
     principle:"원칙 ④ 반복 맥락의 설정화",
     hint:`그 두 문구가 지금 누구의 기억에 의존하고 있는지 볼 것.`}
  ]},

  /* ================= CH 4 설정·지식·지침 유지·갱신 ================= */
  { id:"p5c4", ch:"CH 4", obj:"5.4", title:"설정·지식·지침 유지·갱신", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"설정 노후화(configuration drift): 설정이 현재 업무와 어긋나며 결과가 서서히 나빠지는 현상",
     html:`<h4>① 설정이 낡는 방식</h4>
      <ul>
        <li>낡은 설정은 오류 메시지 없이 결과 품질을 조금씩 떨어뜨림</li>
        <li>대표 증상: "잘 되던 결과가 언제부턴가 틀어짐"</li>
        <li>설정 작업의 나머지 절반은 유지 관리</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>설정 위치</th><th>낡는 방식</th><th>결과에 보이는 증상</th></tr>
        <tr><td>지침</td><td>지난 분기 절차, 기간, 승인자 기준</td><td>이전 기간 기준으로 정리</td></tr>
        <tr><td>지식 기반</td><td>대체된 문서가 남아 있음</td><td>이전 버전 수치와 문구 인용</td></tr>
        <tr><td>스킬</td><td>예전 양식 기준</td><td>매번 형식이 조금씩 틀림</td></tr>
        <tr><td>메모리</td><td>퇴사자, 끝난 결정, 바뀐 선호</td><td>떠난 담당자를 수신자로 적음</td></tr>
      </table></div>
      <ul>
        <li>[[공식 샘플 2|p0l2#2]]도 같은 경우: 제안서 프로젝트가 폐기된 가격표(지식 기반)와 다른 고객사 내용(메모리) 때문에 틀어짐</li>
      </ul>
      <h4>② 정기 설정 점검</h4>
      <ul>
        <li>활성 프로젝트의 지침, 지식 기반, 스킬을 월 1회 정도 현재 업무와 대조하는 습관. 대부분의 노후화를 이 점검에서 잡음</li>
        <li>뚜렷한 이유 없이 품질이 떨어졌다면 점검이 늦었다는 신호</li>
      </ul>
      <div class="sample"><span class="sl">예시 · 월간 설정 점검표 (영업지원팀 제안서 프로젝트)</span>□ 지침: 현재 절차, 기간, 승인자와 맞는가
□ 지식 기반: 대체된 문서, 초안, 지난 분기 자료가 남아 있지 않은가
□ 스킬: 이 프로젝트에 맞는 스킬이 켜져 있는가, 직접 올린 스킬이 현재 양식 기준인가
□ 메모리: 퇴사자, 끝난 결정, 바뀐 선호가 남아 있지 않은가
□ 커넥터: 지금 작업에 필요한 서비스만 연결되어 있는가
□ 공유: 바꾼 항목과 이유를 프로젝트 사용자에게 알렸는가
점검일: 매월 첫째 주 · 담당: 프로젝트 관리자</div>
      <ul>
        <li>결과가 미묘하게 틀려지면 프롬프트를 고치기 전에 설정부터 확인</li>
        <li>낡은 지시를 고치고, 이전 양식을 지우고, 퇴사자 메모리를 삭제하면 프롬프트를 바꾸지 않아도 품질이 돌아옴</li>
        <li>매번 형식이 조금씩 틀리게 나오는 스킬은 프롬프트로 매번 보정하지 않고 스킬 자체를 고침</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"스킬 업데이트, 메모리 관리 주기(memory lifecycle), 변경 알리기",
     html:`<h4>① 스킬 업데이트 방식</h4>
      <ul>
        <li>자동으로 바뀌는 것과 사람이 직접 고쳐야 바뀌는 것을 구분</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>스킬 종류</th><th>업데이트 방식</th><th>사용자가 할 일</th></tr>
        <tr><td>Anthropic이 만든 스킬</td><td>Anthropic이 관리</td><td>결과가 기대와 다르면 원인 점검</td></tr>
        <tr><td>조직이 배포한 스킬</td><td>새 버전이 승인되면 적용. 승인 전까지는 기존 버전</td><td>문제가 보이면 배포 담당자에게 알림</td></tr>
        <tr><td>동료가 공유한 스킬</td><td>소유자가 고치면 다음 사용 때 자동 반영. 받은 사람은 고칠 수 없음</td><td>바뀐 결과가 업무에 맞는지 확인</td></tr>
        <tr><td>직접 올린 스킬</td><td>사용자가 직접 고쳐야 바뀜</td><td>양식이나 절차가 바뀌면 파일을 고쳐 다시 올리고 결과 몇 건 대조</td></tr>
      </table></div>
      <h4>② 메모리 관리 주기</h4>
      <ul>
        <li>메모리는 양보다 정확성이 중요. 지난 분기에는 맞았지만 검토하지 않은 항목이 지금 작업을 잘못 이끎</li>
      </ul>
      <div class="flow"><span class="nd">① 검토<small>월 1회 정도</small></span><span class="ar">→</span><span class="nd">② 수정·삭제<small>퇴사자, 끝난 결정</small></span><span class="ar">→</span><span class="nd">③ 내보내기<small>큰 변경 전 기록 보관</small></span><span class="ar">→</span><span class="nd">④ 메모리 재설정<small>계정 전체가 낡았을 때</small></span></div>
      <ul>
        <li>①·②는 정기적으로 반복</li>
        <li>③·④는 조직 개편이나 고객사 변경처럼 큰 변경이 있을 때만. ④ 전에는 ③ 먼저</li>
        <li>내보내기: 메모리 관리 화면의 내용을 옮기거나, Claude에게 메모리를 그대로 적어 달라고 요청해 파일로 보관</li>
        <li>메모리 재설정은 프로젝트 메모리까지 계정의 모든 메모리를 영구 삭제하며 되돌릴 수 없음. 프로젝트 하나만 낡았으면 해당 항목만 수정·삭제 (<a href="https://support.claude.com/ko/articles/11817273" target="_blank" rel="noopener">도움말 ↗</a>)</li>
        <li>시크릿 채팅은 프로젝트 밖의 대화 하나를 메모리와 기록에서 빼는 기능. 이미 쌓인 메모리를 정리하는 수단이 아님 ([[PART 03 CH 4|p1c4]])</li>
      </ul>
      <div class="sample bad"><span class="sl">예시 · 점검 전 (분기 실적 브리핑 프로젝트, 10월)</span>지침: "2026년 2분기 목표 대비 실적으로 정리할 것"
메모리: "보고 대상: 영업본부 박 상무"
지식 기반: 3분기_실적.xlsx, 2분기_실적.xlsx, 2분기_보고양식.docx
결과: 3분기 데이터를 2분기 목표와 비교하고, 8월에 다른 본부로 옮긴 박 상무에게 보고하는 초안</div>
      <div class="sample good"><span class="sl">예시 · 점검 후</span>지침: "2026년 3분기 목표 대비 실적으로 정리할 것"
메모리: 박 상무 항목 삭제, "보고 대상: 영업본부 최 상무" 추가
지식 기반: 3분기_실적.xlsx, 보고양식_2026-07.docx (2분기 파일 삭제)</div>
      <h4>③ 변경 알리기</h4>
      <div class="tbl"><table>
        <tr><th>대상</th><th>할 일</th></tr>
        <tr><td>설정</td><td>새 승인자, 예산 동결, 기간 변경처럼 Claude가 스스로 알 수 없는 변화는 지침이나 메모리에 직접 추가</td></tr>
        <tr><td>사용자</td><td>공유 프로젝트의 설정을 바꾸면 모든 사용자의 결과가 바뀜. 무엇을 왜 바꿨는지 알려야 각자 쓰던 보정 프롬프트와 충돌하지 않음</td></tr>
        <tr><td>확정</td><td>바꾼 규칙은 몇 번의 실제 작업에서 기존 방식과 비교한 뒤 기본값으로 확정 ([[PART 04 CH 5|p7c3]])</td></tr>
      </table></div>
      <div class="sample"><span class="sl">예시 · 공유 프로젝트 변경 공지 (팀 채널)</span>[영업 제안서 프로젝트 설정 변경 안내]
- 변경 항목: 지침의 할인 조건 규칙 (조건별 표 한 개로 고정)
- 변경 이유: 할인 조건 문단이 읽기 어렵다는 의견 5건
- 시험 기간: 11월 1~2주차. 기존 방식과 새 방식으로 각각 3건씩 작성해 비교
- 요청 사항: 각자 쓰던 할인 조건 보정 프롬프트는 시험 기간 동안 쓰지 않음
- 확정 시점: 11월 3주차 회의에서 결정. 문의는 프로젝트 관리자에게</div>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"증상별 유지 관리 판단",
     html:`__MAP:setup__
      <h4>① 증상에 따른 점검 위치</h4>
      <div class="tbl"><table>
        <tr><th>증상</th><th>점검 위치</th><th>조치</th></tr>
        <tr><td>새 자료는 있는데 이전 기간 기준으로 정리됨</td><td>지침, 메모리</td><td>기간을 새 기준으로 갱신</td></tr>
        <tr><td>대체된 문구나 수치를 인용</td><td>지식 기반</td><td>이전 버전 삭제</td></tr>
        <tr><td>서식 스킬의 결과가 매번 조금씩 틀림</td><td>스킬</td><td>직접 올린 스킬이면 고쳐서 다시 올림. 공유받은 스킬이면 소유자에게 알림</td></tr>
        <tr><td>떠난 담당자나 끝난 결정을 언급</td><td>메모리</td><td>해당 항목 수정·삭제</td></tr>
        <tr><td>계정 메모리 전체에 잘못 이끌 만큼 낡은 맥락이 쌓임</td><td>메모리 전체</td><td>내보내기로 기록을 보관한 뒤 메모리 재설정. 프로젝트 하나만이면 항목 수정·삭제</td></tr>
        <tr><td>몇 달 동안 뚜렷한 이유 없이 품질이 떨어짐</td><td>설정 전체</td><td>지침, 지식 기반, 스킬 점검</td></tr>
        <tr><td>새 대화의 첫 응답부터 조건을 무시</td><td>프롬프트 (설정 문제 아님)</td><td>요청 구체화 ([[PART 01|part:p1]])</td></tr>
        <tr><td>긴 대화 중간부터 형식이 흐트러짐</td><td>대화 길이 (설정 문제 아님)</td><td>요약 후 새 대화 ([[PART 03 CH 4|p1c4]])</td></tr>
      </table></div>
      <h4>② 진단 순서에서 이 챕터의 위치</h4>
      <div class="flow"><span class="nd">① 프롬프트<small>요청에 빠진 조건</small></span><span class="ar">→</span><span class="nd">② 대화 길이<small>컨텍스트 요약</small></span><span class="ar">→</span><span class="nd">③ 기능·모델<small>맞는 도구인가</small></span><span class="ar">→</span><span class="nd hot">④ 설정 최신성<small>지침·지식 기반·스킬·메모리</small></span><span class="ar">→</span><span class="nd">⑤ 일의 적합성<small>마지막에 의심</small></span></div>
      <ul>
        <li>공식 준비 강좌 모듈 7의 진단 순서. 왼쪽일수록 확인 비용이 낮음 ([[PART 01 CH 5|p7c1]])</li>
        <li>"잘 되던 결과가 어긋남"이라는 증상이면 ④부터 의심</li>
        <li>오류 메시지 없이 결과가 서서히 틀어진 상황의 정답: 해당 설정 위치를 고치는 조치</li>
      </ul>
      <h4>③ 자주 틀리는 내용</h4>
      <div class="mis">
        <div class="mi"><p class="mx">✗ 직접 올린 스킬이 자동으로 업데이트될 것으로 기대</p><p><b>틀린 이유</b> 직접 올린 스킬은 사용자가 고쳐야 바뀜</p><p class="mo"><b>맞는 선택</b> 양식이 바뀌면 고쳐서 다시 올리고 결과 대조</p></div>
        <div class="mi"><p class="mx">✗ 큰 변경 전에 메모리를 내보내지 않고 바로 재설정</p><p><b>틀린 이유</b> 재설정은 되돌릴 수 없어 남겨야 할 항목의 기록까지 사라짐</p><p class="mo"><b>맞는 선택</b> 내보내기로 기록을 보관한 뒤 재설정. 프로젝트 하나만이면 항목 수정·삭제</p></div>
        <div class="mi"><p class="mx">✗ "이전 정보는 무시할 것"을 지침에 추가하고 낡은 항목은 그대로 둠</p><p><b>틀린 이유</b> 낡은 항목이 남아 계속 영향을 줌</p><p class="mo"><b>맞는 선택</b> 낡은 항목 자체를 수정·삭제</p></div>
        <div class="mi"><p class="mx">✗ 새 파일만 추가하고 지침의 기간 표기는 그대로 둠</p><p><b>틀린 이유</b> 지침이 이전 기간을 기준으로 정리하게 만듦</p><p class="mo"><b>맞는 선택</b> 지침, 지식 기반, 메모리를 함께 갱신</p></div>
        <div class="mi"><p class="mx">✗ 공유 프로젝트의 설정을 바꾸고 사용자에게 알리지 않음</p><p><b>틀린 이유</b> 각자 쓰던 보정 프롬프트와 충돌</p><p class="mo"><b>맞는 선택</b> 무엇을 왜 바꿨는지 공지</p></div>
        <div class="mi"><p class="mx">✗ 바꾼 규칙을 비교 없이 곧바로 모든 사람의 기본값으로 확정</p><p><b>틀린 이유</b> 잘못된 변경의 손실이 모두에게 쌓임</p><p class="mo"><b>맞는 선택</b> 몇 번의 실제 작업에서 비교 후 확정</p></div>
        <div class="mi"><p class="mx">✗ 결과가 틀어지자 프롬프트를 다시 쓰거나 모델부터 교체</p><p><b>틀린 이유</b> 원인이 설정에 있으면 그대로 남음</p><p class="mo"><b>맞는 선택</b> 설정 위치별 점검</p></div>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Quarterly briefs drift", ts:"5.4",
     q:`A sales enablement manager set up a Project that produced competitor briefs smoothly for two quarters. This quarter the briefs compare results against last quarter's targets and address a regional director who left the company in August. No error appears, and the new quarter's data file is already in the Project. What is the MOST likely cause?`,
     ko:`한 영업지원 매니저가 만든 프로젝트가 두 분기 동안 경쟁사 브리핑을 문제없이 만들어 왔음. 이번 분기에는 브리핑이 지난 분기 목표와 실적을 비교하고, 8월에 퇴사한 지역 본부장을 수신자로 적음. 오류 메시지는 없고 이번 분기 데이터 파일은 이미 프로젝트에 있음. 가장 가능성 높은 원인은 무엇인가?`,
     opts:[
       {t:`The instructions and remembered details still point to last quarter and the former director, so they need updating.`, ko:`지침과 기억된 정보가 아직 지난 분기와 전임 본부장을 가리키고 있어 갱신이 필요함`, ok:true},
       {t:`The requests have become too brief, so each prompt now needs more background on this quarter's goals and audience.`, ko:`요청이 너무 짧아져서 프롬프트마다 이번 분기 목표와 독자에 대한 배경을 더 넣어야 함`},
       {t:`The conversation history has grown too long, so earlier instructions were compressed and should be pasted in again.`, ko:`대화 이력이 너무 길어져 앞선 지시가 압축되었으므로 다시 붙여넣어야 함`},
       {t:`The model has gradually degraded from repeated use in one Project, so a higher tier is needed to restore quality.`, ko:`한 프로젝트에서 반복 사용하면서 모델 성능이 점점 떨어졌으므로 상위 등급이 필요함`}
     ],
     explain:{ good:`"예전엔 잘 됐는데 오류 없이 틀어졌다"는 증상은 낡은 설정을 가리킴. 새 데이터는 이미 지식 기반에 있으므로, 이전 기간을 고정한 지침과 퇴사자가 남은 메모리가 원인임. 기간을 갱신하고 낡은 메모리 항목을 지우면 프롬프트 방식을 바꾸지 않아도 품질이 돌아옴.`,
       wrongs:[
         `<b>B:</b> 두 분기 동안 같은 요청으로 잘 작동했음. 첫 응답부터 틀리는 명세 부족과 증상이 다름.`,
         `<b>C:</b> 긴 대화의 압축은 한 대화 중간부터 형식이 흐트러지는 증상임. 지난 분기 목표와 퇴사자라는 구체적인 낡은 정보는 설정에 남은 내용을 가리킴.`,
         `<b>D:</b> 모델 성능 저하를 뒷받침하는 단서가 지문에 없음. 낡은 정보의 출처를 확인하지 않고 도구를 바꾸는 대응임.`
       ]},
     principle:"원칙 ⑥ 원인 진단 후 수정",
     hint:`새 자료는 이미 있다는 조건과, 결과에 나타난 정보가 얼마나 구체적으로 낡았는지를 함께 볼 것.`,
     why:{ q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[
         {t:`새 데이터는 이미 있는데 지침과 메모리가 지난 분기와 퇴사자를 고정하고 있음`, ok:true},
         {t:`유지보수가 공식 권장 절차라서`},
         {t:`분기가 바뀌면 Claude가 지식 기반을 자동으로 비우기 때문에`},
         {t:`같은 프로젝트를 오래 쓰면 모델 성능이 떨어지기 때문에`}
       ],
       explain:`결과에 나온 낡은 정보가 어디에 저장되어 있는지 추적하면 고칠 설정 위치가 정해짐. 이 문항에서는 지침과 메모리임.` }},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Run-sheet Skill", ts:"5.4",
     q:`An event planner formats vendor run-sheets with a custom Skill she uploaded last spring. In July the company switched to a new run-sheet template, and the brand team shared it with everyone. Three months later her run-sheets still follow the old layout. She had assumed the Skill would pick up company changes on its own. What is the MOST appropriate next step?`,
     ko:`한 행사 기획자가 지난봄 직접 올린 스킬로 협력업체 진행표를 정리함. 7월에 회사가 새 진행표 양식으로 바꾸었고 브랜드팀이 전 직원에게 공유함. 석 달이 지났는데도 진행표가 예전 배치로 나옴. 기획자는 스킬이 회사 변경 사항을 알아서 반영할 것이라고 생각했음. 가장 적절한 다음 단계는 무엇인가?`,
     opts:[
       {t:`Revise the Skill's files to match the new template, upload it again, and compare a few outputs with the template.`, ko:`스킬 파일을 새 양식에 맞게 고쳐 다시 업로드하고, 결과 몇 건을 양식과 대조하기`, ok:true},
       {t:`Wait for the next automatic update, since Skills are refreshed when the company publishes a new official template.`, ko:`회사가 새 공식 양식을 배포하면 스킬이 갱신되므로 다음 자동 업데이트를 기다리기`},
       {t:`Add the new template to each Project's files and keep the Skill as it is, letting Claude reconcile the two layouts.`, ko:`새 양식을 각 프로젝트 파일에 추가하고 스킬은 그대로 두어 Claude가 두 배치를 조정하게 하기`},
       {t:`Describe the new layout in detail in every request, so the Skill's output is corrected each time it runs.`, ko:`요청할 때마다 새 배치를 자세히 설명해 스킬이 실행될 때마다 결과를 바로잡기`}
     ],
     explain:{ good:`직접 올린 스킬은 다시 업로드해야만 바뀜. 자동 업데이트는 Anthropic이 만든 스킬과 조직이 배포한 스킬에 해당함. 절차가 담긴 스킬 자체를 고쳐야 모든 프로젝트에서 한 번에 바로잡히고, 몇 건을 대조해 새 양식대로 나오는지 확인함.`,
       wrongs:[
         `<b>B:</b> 사용자가 올린 직접 올린 스킬에는 자동 업데이트가 없음. 기다려도 예전 배치가 계속 나옴.`,
         `<b>C:</b> 낡은 절차(Skill)와 새 자료(양식 파일)가 서로 다른 내용을 담게 되어 결과가 더 불안정해질 수 있음. 원인인 스킬은 그대로임.`,
         `<b>D:</b> 매번 프롬프트로 보정하면 유지보수를 사람의 기억에 맡기게 됨. 설정을 고치면 한 번으로 끝남.`
       ]},
     principle:"원칙 ④ 반복 맥락의 설정화",
     hint:`그 스킬을 누가 올렸는지가 업데이트 방식을 정함.`}
  ]},

  /* ================= CH 5 피드백 반영 ================= */
  { id:"p7c2", ch:"CH 5", obj:"5.4", title:"결과에 따른 설정 조정", steps:[

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"피드백 루프(feedback loop)와 조정 지점(lever)",
     html:`<h4>① 피드백 루프</h4>
      <ul>
        <li>결과 확인 → 부족한 점에 이름 붙이기 → 조정 지점 하나 수정 → 다시 실행해 비교하는 반복 과정</li>
        <li>목적: 한 번의 수정이 다음 결과에 어떤 차이를 냈는지 확인</li>
        <li>상사, 고객, 동료의 피드백을 받은 표현 그대로 전달하면 결과는 거의 바뀌지 않음. 무엇을 바꿀지 정한 지시로 옮겨야 함</li>
      </ul>
      <h4>② 조정 지점 세 가지</h4>
      <div class="tbl"><table>
        <tr><th>조정 지점</th><th>정체</th><th>예</th><th>영향 범위</th></tr>
        <tr><td>프롬프트</td><td>이번 요청에 쓰는 문장</td><td>대상 독자, 작업 동사, 길이 제한</td><td>이번 한 번</td></tr>
        <tr><td>들어가 있는 맥락</td><td>이번 대화에 들어간 자료</td><td>첨부 문서, 대화에 남은 이전 내용, 지식 기반 파일</td><td>이 대화나 프로젝트</td></tr>
        <tr><td>설정</td><td>매번 자동으로 적용되는 프로젝트·도구 설정</td><td>프로젝트 지침, 스킬, 모델·기능 선택</td><td>이후 모든 대화</td></tr>
      </table></div>
      <h4>③ 반응과 지시의 차이</h4>
      <ul>
        <li>반응: "뭔가 아니다", "좀 더 잘 썼으면", "브랜드 느낌이 안 난다". 불만은 전달하지만 무엇을 바꿀지는 없음</li>
        <li>반응을 지시로 바꾸는 질문
          <ul>
            <li>이 결과가 맞으려면 무엇이 있어야 하는가</li>
            <li>그것을 통제하는 조정 지점은 어디인가</li>
          </ul>
        </li>
        <li>조정 지점을 짚지 못하면 아직 반응 단계. 그 상태의 다음 시도는 추측</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>받은 피드백</th><th>빠진 것</th><th>조정 지점</th><th>바꾼 지시 예시</th></tr>
        <tr><td>"너무 뻔하다"</td><td>대상 독자와 원하는 행동</td><td>프롬프트의 맥락</td><td>독자: 서울 거주 30대 1인 가구. 목표 행동: 체험단 신청 버튼 클릭</td></tr>
        <tr><td>"톤이 안 맞는다"</td><td>어조 제약</td><td>프로젝트 지침</td><td>고객 대상 문서는 존댓말. 감탄사와 과장 형용사 금지</td></tr>
        <tr><td>"요점이 안 보인다"</td><td>결과물이 답할 질문</td><td>프롬프트 첫 줄</td><td>이 메모가 답할 질문: 3월 광고 예산을 늘려야 하는가</td></tr>
        <tr><td>"숫자가 이상하다"</td><td>계산 방식</td><td>기능 선택</td><td>증감률은 코드 실행으로 계산하고 계산식 함께 표시</td></tr>
      </table></div>
      <div class="sample bad"><span class="sl">예시 · 반응을 그대로 전달한 기록</span>1차 팀장 의견: 별로임 → Claude에 "다시 더 좋게 써 줘" 요청
2차 팀장 의견: 여전히 별로임 → "훨씬 더 좋게" 요청
3차: 결과가 비슷해 담당자가 처음부터 직접 다시 씀</div>
      <div class="sample good"><span class="sl">예시 · 조정 지점을 기록한 피드백 기록</span>회차 | 받은 피드백 | 빠진 것 | 조정 지점 | 바꾼 내용 | 결과
1 | 요점이 안 보임 | 답할 질문 | 프롬프트 | 첫 줄에 "증액 여부 판단" 명시 | 판단이 첫 문단으로 이동
2 | 근거 수치가 틀림 | 계산 방식 | 기능 선택 | 증감률을 코드 실행으로 계산 | 원자료와 수치 일치 확인
3 | 어조가 딱딱함 | 어조 제약 | 지침 | "내부 보고는 간결한 평서문" 추가 | 수정 요청 없이 통과</div>
      <h4>④ 한 번에 하나씩, 멈출 때</h4>
      <ul>
        <li>한 회차에는 조정 지점 하나만 바꾸고 이전 결과와 나란히 비교. 무엇이 효과를 냈는지 보임 ([[PART 01 CH 4|p2c3]])</li>
        <li>같은 요청을 여러 번 돌려 마음에 드는 것을 고르는 방식은 조정이 아님. 다음 회차에 남는 것이 없음</li>
        <li>변화가 단어 몇 개 수준으로 줄면 수렴. 남은 부분은 직접 편집</li>
        <li>위험이 큰 외부 산출물에서 개선이 멈추면 동료나 전문가의 사람 검토로 넘김 ([[PART 02 CH 4|p3c4]])</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"수정 보존(capture): 효과가 확인된 수정을 설정으로 옮기는 일",
     html:`<h4>① 설정으로 옮기는 이유</h4>
      <ul>
        <li>효과가 확인된 수정을 대화 안에만 두지 않고 설정(프로젝트 지침, 스킬, 지식 기반)으로 옮겨 다음 실행과 다른 담당자에게도 적용</li>
        <li>설정으로 옮기는 행위를 승격(promote)이라고 함</li>
        <li>대화 안에서만 고친 수정은 그 대화가 끝나면 다시 쓰이지 않음. 매주, 그 일을 맡는 모든 사람이 같은 수정을 다시 찾아내야 함</li>
        <li>설정으로 한 번 옮기면 매번 드는 비용이 한 번 드는 비용으로 바뀜</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>구분</th><th>대화 안에서만 고침</th><th>설정으로 옮김</th></tr>
        <tr><td>다음 주 같은 작업</td><td>담당자가 기억해서 다시 말해야 함</td><td>새 대화에도 자동 적용</td></tr>
        <tr><td>다른 담당자가 맡을 때</td><td>수정 내용을 모름</td><td>같은 프로젝트를 쓰면 그대로 적용</td></tr>
        <tr><td>깜빡했을 때</td><td>같은 오류가 다시 나감</td><td>설정을 바꾸기 전까지 유지</td></tr>
      </table></div>
      <ul>
        <li>판정 질문: 이 수정이 다음에도, 다른 사람에게도 다시 필요한가. 그렇다면 설정에 둠</li>
      </ul>
      <h4>② 사례: 테스트 계정 제외</h4>
      <ul>
        <li>상황: 앱 마케팅팀 담당자가 프로젝트에서 월간 회원 지표 보고서를 만듦. 매달 대화 중에 내부 테스트 계정을 집계에서 빼라고 말로 상기시킴</li>
        <li>일어난 일: 담당자가 휴가 간 사이 동료가 같은 보고서를 대신 작성. 동료는 이 수정을 몰랐고, 테스트 계정이 포함된 회원 수가 경영진 보고서로 나감</li>
        <li>원인: 효과 있는 수정이 한 사람의 대화 습관에만 있었음</li>
      </ul>
      <div class="sample bad"><span class="sl">예시 · 매달 대화에서 하던 말</span>참고로 이번에도 테스트 계정은 빼고 집계해 줘.</div>
      <div class="sample good"><span class="sl">예시 · 프로젝트 지침에 추가한 규칙</span>회원 수 집계 규칙
- 이메일 도메인이 @test.example인 계정과 계정명이 "qa_"로 시작하는 계정은 모든 지표에서 제외
- 제외한 계정 수를 표 아래에 "테스트 계정 n개 제외"로 표시
- 제외 기준에 해당하는지 애매한 계정은 집계에 넣지 말고 별도 목록으로 표시</div>
      <h4>③ 메모리와 설정의 차이</h4>
      <ul>
        <li>메모리: 대화 사이에 반복되는 사실과 선호를 이어 주는 기능. 반복 패턴을 스스로 잡아낼 수도 있음</li>
        <li>한계: 공식 준비 강좌는 메모리를 사용자별, 최선 노력(best-effort) 방식의 기능으로 설명. 매번, 그리고 동료의 대화에도 적용된다는 보장이 없음</li>
        <li>팀이 함께 지켜야 하거나 반드시 적용되어야 하는 수정은 의도적으로 적어 둔 설정에</li>
        <li>설정 위치: 규칙은 지침, 순서가 있는 절차는 스킬, 참고 자료는 지식 기반 ([[CH 1|p5c1]])</li>
      </ul>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"피드백 대응 판단 기준",
     html:`__MAP:fix__
      <h4>① 한 회차의 진행</h4>
      <div class="flow"><span class="nd">① 결과 확인<small>피드백 수집</small></span><span class="ar">→</span><span class="nd">② 이름 붙이기<small>무엇이 빠졌나</small></span><span class="ar">→</span><span class="nd">③ 조정 지점 하나 수정<small>프롬프트·맥락·설정</small></span><span class="ar">→</span><span class="nd">④ 재실행·비교<small>이전 결과와 나란히</small></span><span class="ar">→</span><span class="nd hot">⑤ 설정에 보존<small>다시 필요한 수정만</small></span></div>
      <ul>
        <li>④에서 개선이 없으면 ②로 돌아가 다른 조정 지점 선택</li>
        <li>⑤는 같은 수정이 다시 필요할 때만</li>
      </ul>
      <h4>② 상황별 선택</h4>
      <div class="tbl"><table>
        <tr><th>상황</th><th>선택</th><th>이유</th></tr>
        <tr><td>피드백이 "별로다" 수준으로만 옴</td><td>무엇이 달라야 하는지 되물어 구체화</td><td>막연한 반응을 그대로 전달하면 다음 결과가 바뀌지 않음</td></tr>
        <tr><td>피드백이 구체적임. 예: 결론이 너무 늦게 나옴</td><td>해당 조정 지점 하나만 수정 후 비교</td><td>무엇이 효과였는지 확인 가능</td></tr>
        <tr><td>같은 수작업 수정을 매주 반복</td><td>프로젝트 지침이나 스킬로 보존</td><td>매번 드는 비용이 한 번으로 줄어듦</td></tr>
        <tr><td>곧 다른 사람이 업무를 이어받음</td><td>수정을 설정에 반영</td><td>인수인계 메모는 Claude의 결과를 바꾸지 못함</td></tr>
        <tr><td>몇 회차째 변화가 미미함</td><td>반복 중단 후 직접 편집. 고위험 산출물이면 사람 검토</td><td>수렴 상태에서 추가 프롬프트는 시간만 씀</td></tr>
        <tr><td>좋아진 느낌만 있고 근거가 없음</td><td>이전 결과와 나란히 비교</td><td>비교 없이 확정하면 효과를 알 수 없음</td></tr>
      </table></div>
      <h4>③ 자주 틀리는 내용</h4>
      <div class="mis">
        <div class="mi"><p class="mx">✗ "더 좋게", "더 따뜻하게" 같은 막연한 형용사만 추가</p><p><b>틀린 이유</b> 두 사람이 같은 뜻으로 읽지 못하는 지시는 결과를 일관되게 바꾸지 못함</p><p class="mo"><b>맞는 선택</b> 빠진 것에 이름을 붙이고 조정 지점을 바꿈</p></div>
        <div class="mi"><p class="mx">✗ 여러 버전을 대량으로 만들어 고르게 함</p><p><b>틀린 이유</b> 비교 자체는 유용해도 다음 회차에 남는 조정이 없음</p><p class="mo"><b>맞는 선택</b> 조정 지점 하나를 바꿔 비교하고, 효과가 있으면 설정에 보존</p></div>
        <div class="mi"><p class="mx">✗ 인수인계 문서나 점검표만 만듦</p><p><b>틀린 이유</b> 다시 사람의 기억에 의존</p><p class="mo"><b>맞는 선택</b> 수정을 프로젝트 지침이나 스킬에 반영</p></div>
        <div class="mi"><p class="mx">✗ 메모리가 알아서 배울 것이라고 기다림</p><p><b>틀린 이유</b> 최선 노력(best-effort) 방식이라 매번, 팀 전체에 적용된다는 보장이 없음</p><p class="mo"><b>맞는 선택</b> 의도적으로 적어 둔 설정에 보존</p></div>
        <div class="mi"><p class="mx">✗ 피드백 한 번에 모델 등급부터 바꿈</p><p><b>틀린 이유</b> 어조나 요점 문제의 원인은 지시와 맥락</p><p class="mo"><b>맞는 선택</b> 피드백이 가리키는 조정 지점 수정</p></div>
      </div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Weekly competitor briefing", ts:"5.4",
     q:`A sales enablement manager uses a Claude Project to produce a weekly competitor briefing for the sales team. Every week she moves the pricing changes to the top and deletes a general market-trends section that sellers say they never read. A colleague will take over the briefing next month. What is the MOST durable way to handle these edits?`,
     ko:`세일즈 지원 매니저가 Claude 프로젝트로 영업팀용 주간 경쟁사 브리핑을 만듦. 매주 가격 변동 내용을 맨 위로 옮기고, 영업 담당자들이 읽지 않는다고 한 일반 시장 동향 섹션을 삭제함. 다음 달부터 동료가 이 브리핑을 맡을 예정임. 이 편집을 처리하는 가장 오래 유지되는 방법은 무엇인가?`,
     opts:[
       {t:`Add the section order and the trends-section removal to the Project's instructions, then check the next briefing.`, ko:`섹션 순서와 동향 섹션 제외를 프로젝트 지침에 추가하고, 다음 브리핑으로 확인하기`, ok:true},
       {t:`Keep making both edits by hand and write a handover note so the colleague knows exactly what to change each week.`, ko:`두 편집을 계속 직접 하고, 동료가 매주 무엇을 고칠지 알도록 인수인계 메모 작성하기`},
       {t:`Switch the Project to a more capable model so that it can work out on its own what the sales team prefers to read.`, ko:`영업팀이 선호하는 내용을 스스로 파악하도록 프로젝트의 모델을 더 역량 높은 모델로 바꾸기`},
       {t:`Leave it to Memory, which should pick up the pattern after a few more weeks of seeing the same edits being made.`, ko:`같은 편집을 몇 주 더 보면 패턴을 잡을 것이므로 메모리에 맡기기`}
     ],
     hint:`다음 달에는 다른 사람이 같은 작업을 함. 선택지마다 수정 내용이 어디에 남는지 비교할 것.`,
     explain:{good:`같은 수작업 수정이 매주 반복되고 담당자도 바뀌므로 이 수정은 다시 필요함. 프로젝트 지침에 넣으면 누가 새 대화를 열어도 같은 순서와 범위가 적용됨. 다음 브리핑을 확인하는 것은 바꾼 설정이 의도대로 작동하는지 보는 단계임.`,
       wrongs:[`<b>B:</b> 인수인계 메모는 동료의 기억에 다시 의존함. 매주 드는 수작업 비용도 그대로 남음.`,
               `<b>C:</b> 모델 등급은 팀의 선호를 알려 주지 않음. 섹션 순서는 지시로 정해야 하는 규칙임.`,
               `<b>D:</b> 메모리는 최선 노력(best-effort) 방식이라 패턴을 잡는다는 보장이 없음. 동료가 맡은 뒤에도 반드시 적용되어야 하는 수정은 의도적으로 적어 둔 설정에 둠.`]},
     principle:"원칙 ④ 반복 맥락의 설정화",
     why:{q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[{t:`같은 수정이 매주, 그리고 다음 달 맡을 동료에게도 다시 필요하다는 점`, ok:true},
             {t:`프로젝트 지침이 Claude의 대표 설정 기능이라는 점`},
             {t:`영업 담당자들이 시장 동향 섹션을 읽지 않는다는 점`},
             {t:`현재 모델이 경쟁사 가격 변동을 잘못 요약하고 있다는 점`}],
       explain:`판정 질문은 이 수정이 다시 필요한가임. 매주 반복되고 담당자도 바뀌므로 설정에 두어야 함.`}},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Donor newsletter feedback", ts:"5.4",
     q:`A nonprofit communications lead used Claude to draft the spring donor newsletter. The executive director read it and said only, "This doesn't sound like us." The lead plans to send Claude the same draft with the note, "Make it sound more like us." What should she do FIRST to make the next draft better?`,
     ko:`비영리단체 커뮤니케이션 리드가 Claude로 봄 후원자 소식지 초안을 작성함. 사무국장은 초안을 읽고 "단체다운 느낌이 아니다"라고만 말함. 리드는 같은 초안에 "단체다운 느낌이 나게 고칠 것"이라는 메모를 붙여 Claude에 보내려 함. 다음 초안을 낫게 만들기 위해 가장 먼저 해야 할 일은 무엇인가?`,
     opts:[
       {t:`Find out what sounds wrong to the director, then give Claude those specifics plus two past newsletters as voice examples.`, ko:`사무국장이 어떤 점을 어색하게 느꼈는지 확인한 뒤, 그 구체 내용과 과거 소식지 2개를 말투 예시로 Claude에 주기`, ok:true},
       {t:`Generate five fresh versions of the newsletter and let the director choose whichever one feels closest to the organization.`, ko:`소식지를 새로 5개 버전 만들어 사무국장이 단체와 가장 가까운 것을 고르게 하기`},
       {t:`Send the draft back with her note, adding that the result should be warmer, more authentic and more personal.`, ko:`메모에 더 따뜻하고, 더 진정성 있고, 더 개인적으로 써야 한다는 말을 덧붙여 초안을 다시 보내기`},
       {t:`Move the task to the most capable model, since matching an organization's voice needs deeper reasoning than drafting.`, ko:`단체의 말투를 맞추는 일은 초안 작성보다 깊은 추론이 필요하므로 가장 역량 높은 모델로 옮기기`}
     ],
     hint:`사무국장의 말에 무엇을 바꿀지가 담겨 있는지 볼 것. 담겨 있지 않다면 그 정보를 어디서 얻어야 하는지 생각할 것.`,
     explain:{good:`사무국장의 말은 반응일 뿐 무엇을 바꿀지 담고 있지 않음. 어떤 표현과 어조가 어긋났는지 확인해 구체적 제약으로 바꾸고 과거 소식지를 예시로 주면, Claude가 맞춰야 할 기준이 생김. 이 조치는 프롬프트와 로드된 컨텍스트라는 조정 지점을 직접 바꿈.`,
       wrongs:[`<b>B:</b> 어긋난 이유를 모르는 상태라 다섯 버전 모두 같은 문제를 가질 수 있음. 다음 회차에 남는 조정도 없음.`,
               `<b>C:</b> "더 따뜻하게", "더 진정성 있게"는 막연한 형용사임. 사람마다 다르게 읽히는 지시는 결과를 일관되게 바꾸지 못함.`,
               `<b>D:</b> 원인을 확인하기 전에 모델부터 바꾼 것임. 단체의 말투는 Claude가 볼 수 없는 정보라 모델 등급으로 채워지지 않음.`]},
     principle:"원칙 ① 요청의 구체화"}
  ]},

  /* ================= D5 미니테스트 ================= */
  { id:"d5test", type:"test", title:"D5 미니테스트 · 8문항", questions:[

    { lvl:"기초", ts:"5.1",
      q:`A high school teacher gives written feedback on student essays every week. In each chat she re-explains the course rubric, attaches the assignment sheet, and repeats her rule: list two strengths and then one improvement, in that order. She wants to stop repeating this setup every week. Which setup BEST fits her needs?`,
      ko:`한 고등학교 교사가 매주 학생 에세이에 서면 피드백을 씀. 대화마다 평가 기준표를 다시 설명하고, 과제 안내문을 첨부하고, "강점 두 개 다음에 개선점 한 개를 이 순서로 쓸 것"이라는 규칙을 반복함. 매주 하는 이 반복을 멈추고 싶음. 가장 알맞은 설정은 무엇인가?`,
      opts:[
        {t:`A Project with the rubric and assignment sheet uploaded as files and the feedback order written as its instruction.`, ko:`평가 기준표와 과제 안내문은 파일로 올리고 피드백 순서는 지침으로 적은 프로젝트`, ok:true},
        {t:`A Project whose instruction field holds the full rubric text, the assignment sheet and the feedback rule all together.`, ko:`지침 칸에 평가 기준표 전문, 과제 안내문, 피드백 규칙을 한꺼번에 모두 넣은 프로젝트`},
        {t:`A regular chat in which she asks Claude to remember the rubric and the feedback rule for all of her future conversations.`, ko:`평가 기준표와 피드백 규칙을 앞으로의 모든 대화에서 기억해 달라고 요청하는 일반 대화`},
        {t:`A Project with only the rubric uploaded, where she reminds Claude of the feedback order at the start of each new chat.`, ko:`평가 기준표만 올린 프로젝트에서 새 대화마다 피드백 순서를 다시 알려 주기`}
      ],
      explain:{ good:`기준표와 안내문은 참고 자료이므로 지식 기반에, "강점 두 개 후 개선점 한 개"는 행동 규칙이므로 지침에 둠. 규칙과 그 규칙이 쓰는 자료를 각각 맞는 위치에 함께 넣어야 반복 없이 같은 결과가 나옴.`,
        wrongs:[
          `<b>B:</b> 긴 참고 자료를 지침에 넣으면 지침이 지나치게 길어지고 수정이 어려워짐. 정작 지켜야 할 규칙도 찾기 어려워짐.`,
          `<b>C:</b> 기준표 같은 고정 참고 자료는 지식 기반, 피드백 순서 같은 행동 규칙은 지침이 맞는 위치임. 메모리는 진행 중 결정과 선호를 이어 주는 위치이고, 공식 강좌 모듈 7도 반복 규칙의 보관처로는 지침 같은 설정을 권함.`,
          `<b>D:</b> 자료는 설정했지만 규칙은 여전히 매번 반복해야 함. 절반만 설정한 상태임.`
        ]},
      principle:"원칙 ④ 반복 맥락의 설정화" },

    { lvl:"실전", ts:"5.1", multi:2,
      q:`A project lead at a marketing agency is setting up a Project for a new client. Four needs came up: a formal tone, with any figure not found in the client's data clearly marked; the client's 40-page brand book; a six-step routine that turns monthly analytics into the report template, which the agency also uses for other clients; and slogans the client approved in earlier meetings. Which TWO placements are correct? (Select TWO.)`,
      ko:`한 마케팅 대행사의 프로젝트 리드가 신규 고객사용 프로젝트를 설정함. 필요한 것은 네 가지임. 격식 있는 어조와 고객 데이터에 없는 수치 표시, 고객사의 40쪽 브랜드북, 월간 분석 데이터를 보고서 양식으로 바꾸는 6단계 절차(다른 고객사에도 같은 절차를 씀), 지난 회의에서 고객이 승인한 슬로건. 올바른 배치 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Put the tone rule and the rule for marking unfound figures in the Project's instructions.`, ko:`어조 규칙과 데이터에 없는 수치 표시 규칙을 프로젝트 지침에 넣기`, ok:true},
        {t:`Build the six-step routine once as a Skill, so other client Projects can reuse it.`, ko:`6단계 절차를 스킬로 한 번 만들어 다른 고객사 프로젝트에서도 재사용하기`, ok:true},
        {t:`Paste the full 40-page brand book into the instructions, so it applies in every conversation.`, ko:`40쪽 브랜드북 전문을 지침에 붙여넣어 모든 대화에 적용되게 하기`},
        {t:`Upload a document describing the six steps to the files, so Claude reads it each time.`, ko:`6단계를 설명한 문서를 파일로 올려 Claude가 매번 읽게 하기`},
        {t:`Store the brand book's color codes and type rules in Memory, so they persist across sessions.`, ko:`브랜드북의 색상 코드와 글꼴 규칙을 메모리에 저장해 세션 간에 유지되게 하기`}
      ],
      explain:{ good:`어조와 수치 표시 같은 행동 규칙은 지침에, 여러 고객사에 반복되는 단계별 절차는 계정 수준의 스킬에 둠. 나머지 두 필요도 위치가 정해져 있음. 브랜드북은 지식 기반, 승인된 슬로건 같은 진행 중 결정은 프로젝트 메모리가 맞는 위치임.`,
        wrongs:[
          `<b>C:</b> 긴 참고 자료를 지침에 넣으면 지침이 지나치게 길어지고 규칙을 관리하기 어려워짐. 브랜드북은 지식 기반에 올림.`,
          `<b>D:</b> 절차를 참고 문서로 올리면 단계가 일관되게 지켜진다는 보장이 없고 다른 고객사 프로젝트에서 재사용할 수도 없음.`,
          `<b>E:</b> 색상 코드처럼 바뀌지 않는 사실은 지식 기반이 맞는 위치임. 메모리는 계속 바뀌는 결정 기록용임.`
        ]},
      principle:"원칙 ④ 반복 맥락의 설정화" },

    { lvl:"기초", ts:"5.2",
      q:`An operations analyst is preparing a weekly vendor-performance summary in Claude. The summary only needs spreadsheets stored in the team's shared drive. A colleague recommends connecting the drive, the team mailbox, the calendar and every other available source "so Claude always has the full picture." What is the MOST appropriate approach?`,
      ko:`한 운영 분석가가 Claude로 주간 협력업체 성과 요약을 준비함. 요약에 필요한 것은 팀 공유 드라이브의 스프레드시트뿐임. 동료는 "Claude가 항상 전체 상황을 알도록" 드라이브, 팀 메일함, 캘린더 등 연결 가능한 모든 소스를 연결하라고 권함. 가장 적절한 방식은 무엇인가?`,
      opts:[
        {t:`Connect only the shared drive for this summary, and add other sources later only when a specific task requires them.`, ko:`이번 요약에는 공유 드라이브만 연결하고, 다른 소스는 특정 작업에 실제로 필요해질 때만 추가하기`, ok:true},
        {t:`Connect every available source now, so the team avoids repeating setup work each time a new task comes along later.`, ko:`나중에 새 작업이 생길 때마다 설정을 반복하지 않도록 지금 연결 가능한 소스를 모두 연결하기`},
        {t:`Connect all the sources, then write a Project instruction telling Claude not to look at mail or calendar entries.`, ko:`모든 소스를 연결한 뒤 메일과 캘린더는 보지 말라는 프로젝트 지침을 쓰기`},
        {t:`Avoid connections entirely and download the spreadsheets each week to paste their contents into the chat by hand.`, ko:`연결은 전혀 쓰지 않고 매주 스프레드시트를 내려받아 내용을 대화에 직접 붙여넣기`}
      ],
      explain:{ good:`커넥터는 작업에 필요한 범위를 골라 연결함. 일을 해낼 수 있는 가장 좁은 접근만 주고, 작업이 바뀌면 다시 판단함. 필요 없는 메일함과 캘린더까지 연결하면 노출 범위만 넓어짐.`,
        wrongs:[
          `<b>B:</b> 설정 수고를 줄이려고 필요 없는 접근까지 미리 여는 방식임. 접근 범위는 작업에 비례해야 함.`,
          `<b>C:</b> 지침의 "보지 말 것"은 접근 통제가 아님. 연결된 이상 접근 범위는 그대로 넓음.`,
          `<b>D:</b> 필요한 소스까지 연결하지 않아 매주 같은 수작업이 반복됨. 위험을 줄이는 방법은 범위 제한임.`
        ]},
      principle:"원칙 ⑤ 정책·사람 판단 우선" },

    { lvl:"실전", ts:"5.2", multi:2,
      q:`A marketing coordinator wants to connect the team's cloud drive so Claude can help reorganize campaign folders. Her company's Claude workspace is managed by an IT admin. On the add screen she finds three connectors with nearly identical names, one from a publisher she does not recognize. She also plans to have Claude move and rename files automatically every Friday. Which TWO actions are MOST appropriate before she builds this workflow? (Select TWO.)`,
      ko:`한 마케팅 코디네이터가 Claude로 캠페인 폴더 정리를 하려고 팀 클라우드 드라이브를 연결하려 함. 이 회사의 Claude 워크스페이스는 IT 관리자가 관리함. 추가 화면에서 이름이 거의 같은 커넥터 세 개를 발견했는데, 그중 한 개는 모르는 제공자의 것임. 매주 금요일 Claude가 파일을 자동으로 옮기고 이름을 바꾸게 할 계획도 있음. 이 워크플로를 만들기 전 가장 적절한 행동 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Ask the workspace admin which connector and add path the organization has approved before connecting anything.`, ko:`연결하기 전에 조직이 승인한 커넥터와 추가 경로를 워크스페이스 관리자에게 확인하기`, ok:true},
        {t:`Confirm what the approved connector can and cannot do with files before designing the Friday routine around it.`, ko:`금요일 작업을 설계하기 전에 승인된 커넥터가 파일에 대해 할 수 있는 일과 없는 일을 확인하기`, ok:true},
        {t:`Add the connector whose name matches the drive most closely, and remove it later if anything looks unusual.`, ko:`드라이브 이름과 가장 비슷한 커넥터를 추가하고, 이상해 보이면 나중에 제거하기`},
        {t:`Add any of the three and write a Project instruction limiting Claude to the campaign folders only.`, ko:`셋 중 아무거나 추가하고 캠페인 폴더만 다루라는 프로젝트 지침을 쓰기`},
        {t:`Skip the connector and ask Claude to remember the folder structure from earlier chats instead.`, ko:`커넥터 없이 이전 대화에서 본 폴더 구조를 기억하라고 Claude에게 요청하기`}
      ],
      explain:{ good:`이름이 거의 같은 커넥터가 셋이고 그중 한 개는 모르는 제공자의 것임. 공식 강좌는 추가 화면의 눈에 띄는 경로가 조직 승인 목록이 아닌 공개 디렉터리로 이어질 수 있다는 현장 사례를 주의 사항으로 소개함. 그래서 연결 전에 관리자에게 승인된 커넥터와 경로를 확인함. 또한 커넥터마다 할 수 있는 동작이 다를 수 있으므로 자동 작업을 설계하기 전에 그 범위를 확인해야 함.`,
        wrongs:[
          `<b>C:</b> 모르는 제공자의 커넥터를 연결하는 순간 이미 접근이 열림. 나중에 제거하는 것은 사후 대응임.`,
          `<b>D:</b> 지침은 접근 통제가 아님. 어떤 제공자의 커넥터인지 확인하는 문제도 그대로 남음.`,
          `<b>E:</b> 이전 대화의 기억은 현재 폴더 상태를 반영하지 못하고, 파일을 옮기는 작업도 할 수 없음.`
        ]},
      principle:"원칙 ⑤ 정책·사람 판단 우선" },

    { lvl:"기초", ts:"5.3",
      q:`An HR team uses a Project to draft job postings. The only instruction says: "Make every posting inclusive and appealing." Hiring managers report that the drafts still differ widely from one another, and one draft described the team as "young and energetic." Which instruction change is MOST likely to produce consistent, inclusive postings?`,
      ko:`한 HR팀이 채용 공고 초안을 프로젝트로 작성함. 지침은 "모든 공고를 포용적이고 매력적으로 작성할 것" 한 줄뿐임. 채용 관리자들은 초안이 여전히 제각각이고, 한 초안은 팀을 "젊고 활기찬 팀"으로 묘사했다고 알림. 일관되고 포용적인 공고를 만들 가능성이 가장 높은 지침 변경은 무엇인가?`,
      opts:[
        {t:`List required and preferred skills separately, use neutral job titles, and avoid age-related words such as "young."`, ko:`필수·우대 역량을 나눠 적고, 중립적인 직무명을 쓰며, "젊은" 같은 나이 관련 표현을 쓰지 않게 하기`, ok:true},
        {t:`Rewrite it as: "Write inclusive, appealing, and professional postings that truly reflect our company values and culture."`, ko:`"회사의 가치와 문화를 진정으로 반영한 포용적이고 매력적이며 전문적인 공고를 작성할 것"으로 바꾸기`},
        {t:`Upload last year's best-performing posting as an example file and keep the current instruction exactly as it is.`, ko:`작년에 반응이 가장 좋았던 공고를 예시 파일로 올리고 현재 지침은 그대로 두기`},
        {t:`Add a line asking Claude to rate how inclusive each posting is on a scale of one to ten before finishing.`, ko:`마무리 전에 공고마다 포용성 점수를 1~10점으로 매기라는 문장을 추가하기`}
      ],
      explain:{ good:`"포용적으로", "매력적으로" 같은 형용사는 읽는 사람마다 다르게 해석되어 효과가 없음. 역량 구분, 직무명, 피해야 할 표현처럼 확인 가능한 규칙은 누가 읽어도 같은 뜻이고 검토자도 대조하기 쉬움. 채용처럼 사람에게 영향이 큰 업무에서는 편향을 줄이는 규칙을 구체적으로 써야 함.`,
        wrongs:[
          `<b>B:</b> 형용사를 더 늘렸을 뿐 무엇을 해야 하는지는 정해지지 않음. 같은 모호한 지시임.`,
          `<b>C:</b> 예시는 참고가 되지만 규칙이 없으면 예시의 어떤 특징을 따라야 하는지 정해지지 않음. 예시에 편향 표현이 있으면 그대로 반복될 수 있음.`,
          `<b>D:</b> Claude의 자기 평가 점수는 포용성의 근거가 아님. 무엇을 피해야 하는지 알려 주지도 않음.`
        ]},
      principle:"원칙 ① 요청의 구체화" },

    { lvl:"실전", ts:"5.3", multi:2,
      q:`A customer service manager at a travel agency is writing instructions for a Project that 12 agents will use to draft refund replies. Right now the drafts vary in length, sometimes include internal policy codes, and once stated a refund amount that was not in the ticket. Which TWO additions to the instructions would MOST improve consistency and accuracy? (Select TWO.)`,
      ko:`한 여행사의 고객 서비스 매니저가 상담원 12명이 환불 답장 초안에 쓸 프로젝트의 지침을 작성함. 지금은 초안 길이가 제각각이고, 내부 정책 코드가 들어가기도 하며, 한 번은 티켓에 없는 환불 금액이 적힘. 일관성과 정확성을 가장 크게 높일 지침 추가 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`"If the refund amount is not stated in the ticket, write [check account] instead of estimating it."`, ko:`"티켓에 환불 금액이 없으면 추정하지 말고 [계정 확인]으로 쓸 것" 추가하기`, ok:true},
        {t:`"Answer the customer's question in the first sentence, stay under 120 words, and never include internal codes."`, ko:`"첫 문장에서 고객 질문에 답하고, 120단어 이내로 쓰며, 내부 코드는 넣지 말 것" 추가하기`, ok:true},
        {t:`"Always be empathetic, professional and helpful, and do your very best on every single reply."`, ko:`"항상 공감하고 전문적이며 도움이 되게, 모든 답장에 최선을 다할 것" 추가하기`},
        {t:`Paste the full 30-page refund policy into the instructions so every rule is always in front of Claude.`, ko:`30쪽 환불 정책 전문을 지침에 붙여넣어 모든 규칙이 항상 Claude에게 보이게 하기`},
        {t:`"Do not keep customer names or card numbers in memory after this conversation ends."`, ko:`"대화가 끝나면 고객 이름과 카드 번호를 기억하지 말 것" 추가하기`}
      ],
      explain:{ good:`금액이 없을 때의 처리 규칙은 근거 없는 금액이 쓰이는 문제를 막고, 첫 문장·길이·내부 코드 규칙은 12명이 같은 형태의 초안을 받게 함. 둘 다 누가 읽어도 같은 뜻이고 검토자가 바로 확인할 수 있는 조건임.`,
        wrongs:[
          `<b>C:</b> 형용사와 다짐뿐이라 무엇을 바꿔야 하는지 정해지지 않음. 모호한 지시는 효과가 없음.`,
          `<b>D:</b> 긴 참고 자료는 지식 기반에 둠. 지침에 넣으면 지나치게 길어지고 규칙을 관리하기 어려워짐.`,
          `<b>E:</b> "기억하지 말 것"이라는 지시는 데이터 통제 수단이 아님. 카드 번호 같은 민감 정보는 정책에 따라 다룰 수 있는지부터 판단해야 함.`
        ]},
      principle:"원칙 ② 내보내기 전 검증" },

    { lvl:"기초", ts:"5.4",
      q:`A project manager set up a status-report Project in January. It is now October, and the reports have slowly become less useful. Some refer to an approval process the company retired in the summer, and one quoted an outdated report template. Nobody has reviewed the Project's setup since January. What should the manager do FIRST?`,
      ko:`한 프로젝트 매니저가 1월에 현황 보고 프로젝트를 만들었음. 지금은 10월이고 보고서의 유용성이 서서히 떨어짐. 일부는 회사가 여름에 폐지한 승인 절차를 언급하고, 한 건은 예전 보고서 양식을 인용함. 1월 이후 아무도 프로젝트 설정을 점검하지 않았음. 매니저가 가장 먼저 할 일은 무엇인가?`,
      opts:[
        {t:`Review the instructions, files and enabled Skills against how the team works today, and remove what no longer applies.`, ko:`지침·파일·켜진 스킬을 지금 팀의 업무 방식과 대조하고 더 이상 맞지 않는 것을 정리하기`, ok:true},
        {t:`Switch the Project to the most capable model available, since the reports have become less useful over several months.`, ko:`몇 달에 걸쳐 보고서 품질이 떨어졌으므로 프로젝트를 가장 성능 높은 모델로 바꾸기`},
        {t:`Rewrite the weekly report prompt from scratch with more detail about what this month's report should contain.`, ko:`이번 달 보고서에 들어갈 내용을 더 자세히 담아 주간 보고 프롬프트를 처음부터 다시 쓰기`},
        {t:`Delete the Project and start each report in a fresh chat, so no old material can affect the output ever again.`, ko:`프로젝트를 삭제하고 보고서마다 새 대화에서 시작해 예전 자료가 결과에 다시는 영향을 주지 못하게 하기`}
      ],
      explain:{ good:`오류 없이 몇 달에 걸쳐 품질이 떨어진 것은 설정 노후화의 전형적인 증상임. 폐지된 절차는 지침에, 예전 양식은 지식 기반이나 스킬에 남아 있을 가능성이 높으므로 설정을 현재 업무와 대조하는 점검이 먼저임. 월 1회 정도 점검했다면 대부분 일찍 잡혔을 문제임.`,
        wrongs:[
          `<b>B:</b> 모델을 바꿔도 낡은 지침과 양식은 그대로 참조됨. 원인을 확인하지 않은 비싼 대응임.`,
          `<b>C:</b> 원인은 설정에 남은 낡은 내용임. 프롬프트를 다시 써도 같은 설정 위에서 실행됨.`,
          `<b>D:</b> 낡은 부분만 고치면 되는 설정을 통째로 버리는 과잉 대응임. 배경 자료와 규칙을 다시 매번 입력해야 함.`
        ]},
      principle:"원칙 ⑥ 원인 진단 후 수정" },

    { lvl:"실전", ts:"5.4",
      q:`An account director at a PR agency has used one Project for a manufacturing client for two years. The client just reorganized, with new stakeholders, merged departments and a different approval chain. Claude's remembered details are full of former contacts and decisions that no longer apply, and drafts keep addressing people who have left. She plans a large clean-up this week. What is the MOST appropriate approach?`,
      ko:`한 PR 대행사의 어카운트 디렉터가 제조업 고객사 한 곳의 업무를 2년간 한 프로젝트에서 처리해 옴. 고객사가 최근 조직을 개편해 이해관계자, 부서 구성, 승인 라인이 모두 바뀜. Claude에 기억된 정보는 전임 담당자와 더 이상 유효하지 않은 결정으로 가득하고, 초안은 계속 떠난 사람들을 수신자로 적음. 이번 주에 대대적인 정리를 할 계획임. 가장 적절한 방식은 무엇인가?`,
      opts:[
        {t:`Export the current memory for safekeeping, then edit or delete the outdated entries for the new structure and update the instructions to match.`, ko:`현재 메모리를 내보내 보관한 뒤 낡은 항목을 새 구조에 맞게 수정·삭제하고, 지침도 함께 갱신하기`, ok:true},
        {t:`Add an instruction telling Claude to ignore any remembered names and decisions from before the reorganization, and keep the memory as it is.`, ko:`조직 개편 이전에 기억된 이름과 결정은 무시하라는 지침을 추가하고 메모리는 그대로 두기`},
        {t:`Delete the outdated entries one by one right away without saving a copy, since the old structure will not be needed again.`, ko:`예전 구조는 다시 필요 없으므로 사본 없이 낡은 항목을 바로 하나씩 삭제하기`},
        {t:`Leave the memory alone and start new chats, since Claude gives recent conversations more weight than older remembered details.`, ko:`Claude가 오래된 기억보다 최근 대화를 더 중시하므로 메모리는 그대로 두고 새 대화를 시작하기`}
      ],
      explain:{ good:`큰 변경 전에는 메모리를 내보내 보관해 두고, 이 고객사의 낡은 항목을 수정·삭제함. 메모리 재설정은 다른 프로젝트 메모리까지 모두 지우고 되돌릴 수 없으므로 이 프로젝트만 정리할 때는 쓰지 않음. 바뀐 승인 라인처럼 Claude가 스스로 알 수 없는 사실은 지침이나 메모리에 직접 추가해야 함.`,
        wrongs:[
          `<b>B:</b> 낡은 항목과 "무시하라"는 지시가 서로 충돌하는 상태가 됨. 원인인 낡은 메모리는 그대로 남음.`,
          `<b>C:</b> 정리 방향은 맞지만 큰 변경 전에 기록을 남기지 않음. 지운 항목 중 필요한 것이 있어도 확인할 근거가 없음.`,
          `<b>D:</b> 근거 없는 가정임. 새 대화를 열어도 프로젝트의 메모리는 계속 이어짐.`
        ]},
      principle:"원칙 ④ 반복 맥락의 설정화" },

    { ts:"5.4", lvl:"기초",
      q:`A customer support lead asked Claude to draft replies to refund complaints. The quality team reviewed a sample of the drafts and said they "could have been sent to anyone." Which change to the next request MOST directly responds to this feedback?`,
      ko:`고객지원 리드가 환불 불만에 대한 답장 초안을 Claude에 요청함. 품질팀은 초안 일부를 검토한 뒤 "누구에게 보내도 될 법한 답장"이라고 평가함. 이 피드백에 가장 직접적으로 대응하는 다음 요청 변경은 무엇인가?`,
      opts:[
        {t:`Include the refund rule that applies and the specific next step each customer should take.`, ko:`적용되는 환불 기준과 고객별로 취해야 할 구체적 다음 단계를 요청에 넣기`, ok:true},
        {t:`Ask Claude to make every reply sound much more personal, caring and warm toward the customer.`, ko:`모든 답장을 고객에게 훨씬 더 개인적이고 배려 있고 따뜻하게 쓰라고 요청하기`},
        {t:`Run the same request several more times and keep the draft that sounds the least generic overall.`, ko:`같은 요청을 여러 번 더 실행해 가장 덜 일반적으로 들리는 초안을 고르기`},
        {t:`Switch to a faster model so the team can produce more drafts and compare a wider range of them.`, ko:`더 많은 초안을 만들어 폭넓게 비교할 수 있도록 더 빠른 모델로 바꾸기`}
      ],
      explain:{good:`누구에게나 보낼 수 있다는 피드백은 고객별 구체 정보가 빠졌다는 뜻임. 적용할 환불 기준과 고객이 취할 다음 단계를 요청에 넣으면 프롬프트의 맥락이라는 조정 지점이 직접 바뀜.`,
        wrongs:[`<b>B:</b> 막연한 형용사만 더한 요청임. 무엇이 일반적인지 다루지 않아 결과가 일관되게 바뀌지 않음.`,
                `<b>C:</b> 같은 요청을 반복하면 같은 정보 부족이 모든 초안에 남음. 다음 회차에 남는 조정도 없음.`,
                `<b>D:</b> 초안 수를 늘려도 각 초안에 빠진 정보는 그대로임. 모델 속도는 이 피드백과 관계없음.`]},
      principle:"원칙 ① 요청의 구체화" },

    { ts:"5.4", lvl:"실전", multi:2,
      q:`A consultant has revised a client proposal with Claude over five rounds, and the last two rounds changed only a few words each. Separately, in every proposal this quarter she has had to replace "customers" with the client's preferred term, "members." Two teammates also write proposals for this client in the same Project. Which TWO actions are MOST appropriate now? (Select TWO.)`,
      ko:`컨설턴트가 고객 제안서를 Claude와 5회에 걸쳐 수정했고, 마지막 두 회차는 각각 단어 몇 개만 바뀜. 이와 별도로 이번 분기 모든 제안서에서 "customers"를 고객사가 선호하는 용어 "members"로 직접 바꿔야 했음. 같은 프로젝트에서 팀원 2명도 이 고객사 제안서를 작성함. 지금 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)`,
      opts:[
        {t:`Stop prompting on this proposal, finish the remaining edits herself and ask a colleague to review it.`, ko:`이 제안서에 대한 프롬프트 반복을 멈추고 남은 수정은 직접 마친 뒤 동료에게 검토를 요청하기`, ok:true},
        {t:`Add the client's terminology rule to the Project's instructions so every teammate's drafts follow it.`, ko:`모든 팀원의 초안에 적용되도록 고객사 용어 규칙을 프로젝트 지침에 추가하기`, ok:true},
        {t:`Run two more rounds asking Claude to make the proposal "significantly stronger" before sending it.`, ko:`보내기 전에 제안서를 "훨씬 더 강하게" 만들라는 요청으로 두 회차 더 진행하기`},
        {t:`Switch to a different model for a fresh perspective and restart the revision process from the beginning.`, ko:`새로운 관점을 위해 다른 모델로 바꾸고 수정 과정을 처음부터 다시 시작하기`},
        {t:`Tell Claude in this chat to remember the "members" preference so that future proposals use it.`, ko:`이후 제안서에 쓰이도록 이 대화에서 Claude에게 "members" 선호를 기억하라고 말하기`}
      ],
      explain:{good:`최근 회차의 변화가 단어 몇 개 수준이면 반복이 수렴한 상태임. 남은 부분은 직접 편집하고, 외부 고객에게 나가는 제안서이므로 사람 검토를 거침. 용어 교체는 매번, 그리고 팀원에게도 다시 필요한 수정이므로 프로젝트 지침으로 보존해야 함.`,
        wrongs:[`<b>C:</b> 수렴한 상태에서 막연한 요구로 회차를 늘리면 시간만 듦.`,
                `<b>D:</b> 원인 없이 도구를 바꾸고 처음부터 다시 시작하면 잘 된 부분까지 잃음.`,
                `<b>E:</b> 대화 중에 기억하라고 말하는 것은 의도적으로 적어 둔 설정이 아님. 메모리는 최선 노력(best-effort) 방식이라 매번, 그리고 팀원 2명의 초안에도 적용된다는 보장이 없음.`]},
      principle:"원칙 ④ 반복 맥락의 설정화" }
  ]}
]};
