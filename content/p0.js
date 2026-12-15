/* PART 00: 시험 구조 분석 */
window.CCAO.p0 = { id:"p0", lessons:[

  /* ================= 0-1 시험 구조와 출제 비중 ================= */
  { id:"p0l1", ch:"0-1", title:"시험 구조와 출제 비중", steps:[
    {type:"concept", kind:"OVERVIEW · 시험 개요", h:"CCAO-F 시험 개요",
     html:`<h4>① 시험 정보</h4>
      <div class="tbl kv"><table>
        <tr><th>항목</th><th>내용</th></tr>
        <tr><td>시험 이름</td><td>Claude Certified Associate – Foundations (CCAO-F)</td></tr>
        <tr><td>문항</td><td>70문항. 채점 문항 60개, 비채점 문항(unscored item) 10개</td></tr>
        <tr><td>비채점 문항</td><td>다음 시험에 쓸지 평가하는 문항. 점수에 반영되지 않음. 표시 없이 섞여 나옴</td></tr>
        <tr><td>문항 형식</td><td>시나리오 기반 객관식. 문항마다 고를 답의 개수 표시</td></tr>
        <tr><td>시간</td><td>120분</td></tr>
        <tr><td>합격 기준</td><td>환산 점수(scaled score) 720점 이상. 맞힌 결과를 100~1,000점 척도로 바꾼 점수</td></tr>
        <tr><td>성적표</td><td>합격 여부, 환산 점수, 단원(domain)별 정답 비율. 단원별 비율은 합격 판정에 쓰지 않음</td></tr>
        <tr><td>응시 방식</td><td>시험 운영 회사 Pearson의 온라인 감독 시험(OnVUE) 또는 Pearson 시험장. 온라인 감독 시험은 웹캠을 켠 채 감독관 시야 안에서 응시. 책상 위에 메모·책·휴대폰·보조 모니터를 두지 않음</td></tr>
        <tr><td>응시료</td><td>$99. 결제 화면 금액에 파트너 할인 반영</td></tr>
        <tr><td>예약 변경·취소</td><td>온라인 시험은 1시간 전, 시험장은 48시간 전까지. 그 뒤에 바꾸면 응시료 소멸</td></tr>
        <tr><td>신분증</td><td>정부 발급 사진 신분증. 등록 이름과 정확히 같아야 함</td></tr>
        <tr><td>재응시</td><td>대기 기간: 첫 탈락 후 14일, 두 번째 30일, 세 번째 90일. 12개월 동안 최대 4회. 응시할 때마다 응시료</td></tr>
        <tr><td>유효 기간</td><td>12개월. 기간 안에 감독 없는 무료 갱신 평가(renewal assessment)로 연장. 만료되면 정가로 전체 시험 재응시</td></tr>
        <tr><td>사전 요건</td><td>없음. 업무에서 Claude를 꾸준히 써 본 경험 권장</td></tr>
      </table></div>
      <p class="cap">원문: <a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf" target="_blank" rel="noopener">CCAO-F 시험 가이드 ↗</a></p>
      <h4>② 시험 대상</h4>
      <ul>
        <li>업무에서 Claude를 핵심 도구로 쓰는 사람</li>
        <li>직무 예: 업무 분석, 프로젝트 관리, 운영, 마케팅, 커뮤니케이션, HR, 교육, 컨설팅</li>
        <li>사용 환경: claude.ai 웹, 데스크톱, 모바일</li>
        <li>다루는 기능
          <ul>
            <li>채팅(Chat), 프로젝트(Projects), 아티팩트(Artifacts), 모델 선택</li>
            <li>연구(Research), 코드 실행(code execution)을 이용한 분석, 파일·이미지 업로드</li>
            <li>스킬(Skills), 커넥터(connectors). 커넥터는 Google Drive, Gmail, 캘린더 같은 외부 서비스와의 연결</li>
            <li>메모리(memory) 설정, 시크릿 채팅(incognito chat)</li>
          </ul>
        </li>
        <li>각 기능의 설명: [[PART 03 기능·모델·컨텍스트 선택|part:p3]], [[PART 05 설정과 지식 관리|part:p5]]</li>
      </ul>
      <h4>③ 바탕 역량</h4>
      <ul>
        <li>시험이 바탕으로 삼는 AI 활용 능력(AI Fluency)의 네 가지 역량</li>
        <li>위임(Delegation): Claude에게 맡길 일과 사람이 할 일 구분</li>
        <li>설명(Description): 원하는 결과를 정확히 전달</li>
        <li>분별(Discernment): 결과의 품질과 정확성 판단</li>
        <li>책임(Diligence): AI를 쓴 결과물에 대한 책임 유지</li>
      </ul>`},

    {type:"concept", kind:"BLUEPRINT · 출제 범위", h:"6개 단원과 이 사이트의 파트 구성",
     html:`<h4>① 단원별 비중</h4>
      <div class="tbl"><table>
        <tr><th>단원</th><th>비중</th><th>사이트 파트</th><th>모의고사 문항</th><th>준비 강좌 모듈</th></tr>
        <tr><td>D1 작업 정의와 프롬프트<span class="en">(Task Definition and Prompting)</span></td><td>15%</td><td>[[PART 01|part:p1]]</td><td>11</td><td>2, 7</td></tr>
        <tr><td>D2 결과 평가와 품질 관리<span class="en">(Output Evaluation and Quality Control)</span></td><td>20%</td><td>[[PART 02|part:p2]]</td><td>14</td><td>3</td></tr>
        <tr><td>D3 기능·모델·컨텍스트 선택<span class="en">(Capability, Model, and Context Selection)</span></td><td>15%</td><td>[[PART 03|part:p3]]</td><td>10</td><td>1</td></tr>
        <tr><td>D4 업무 흐름 설계와 통합<span class="en">(Workflow Design and Integration)</span></td><td>18%</td><td>[[PART 04|part:p4]]</td><td>13</td><td>4, 7</td></tr>
        <tr><td>D5 설정과 지식 관리<span class="en">(Configuration and Knowledge Management)</span></td><td>15%</td><td>[[PART 05|part:p5]]</td><td>10</td><td>5, 7</td></tr>
        <tr><td>D6 책임 있는 사용·데이터 보호·거버넌스<span class="en">(Responsible Use, Data Protection, and Governance)</span></td><td>17%</td><td>[[PART 06|part:p6]]</td><td>12</td><td>6</td></tr>
      </table></div>
      <ul>
        <li>비중: 채점 문항 중 그 단원이 차지하는 비율</li>
        <li>모의고사 문항: 이 사이트 [[모의고사|exam]] 70문항의 단원별 개수</li>
        <li>준비 강좌 모듈: 가장 가까운 내용을 다루는 <a href="https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/" target="_blank" rel="noopener">공식 준비 강좌(Prep Course) ↗</a>의 모듈 번호. 공식 준비 강좌는 Anthropic 파트너 학습 사이트(Partner Academy)의 강좌로 모듈 8개. 7월판 가이드(7개 단원) 기준으로 짜여 있어 새 가이드 범위와는 일부만 겹침</li>
        <li><a href="https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/troubleshooting-optimization" target="_blank" rel="noopener">모듈 7 문제 해결과 최적화<span class="en">(Troubleshooting &amp; Optimization)</span> ↗</a>의 원인 진단 내용은 [[PART 01 CH 5|p7c1]], [[PART 04 CH 5|p7c3]], [[PART 05 CH 5|p7c2]]에 나눠 수록</li>
      </ul>
      <h4>② 업무 한 건의 흐름으로 본 6개 단원</h4>
      __MAP:__
      <ul>
        <li>도구 고르기(D3), 환경 갖추기(D5), 요청하기(D1), 결과 확인(D2), 업무에 붙이기(D4)</li>
        <li>결과가 나쁘면 원인을 찾아 앞 단계로 복귀(D1, D5)</li>
        <li>데이터·정책·사람 판단(D6)은 모든 단계에 적용</li>
      </ul>`},

    {type:"concept", kind:"FORMAT · 출제 형식", h:"시나리오 기반 출제와 모의고사 구성",
     html:`<div class="callout warn">이 사이트의 연습 문제와 모의고사: 공식 자료와 시험 가이드를 바탕으로 생성한 문항이며 실제 시험과 다를 수 있음</div>
      <h4>① 시험 가이드의 문항 형식</h4>
      <ul>
        <li>가이드 원문: "Scenario-based multiple-choice items; each item states how many responses to select"</li>
        <li>번역: 시나리오 기반 객관식 문항. 문항마다 고를 답의 개수를 밝힘</li>
        <li>시나리오 목록, 시나리오 개수, 시나리오별 문항 수, 시험 화면 배치: 가이드에 안내 없음</li>
        <li>이 사이트의 풀이: 업무 상황(시나리오)을 주고 그 상황에 대한 문항을 내는 방식. 가이드에 이 풀이 문장은 없음</li>
      </ul>
      <p class="cap">원문: <a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf" target="_blank" rel="noopener">CCAO-F 시험 가이드 ↗</a></p>
      <h4>② 이 사이트 모의고사의 구성</h4>
      <div class="tbl kv"><table>
        <tr><th>항목</th><th>내용</th></tr>
        <tr><td>상황 묶음</td><td>[[모의고사|exam]] 전용 회차 70문항을 연습용 상황 4개로 묶음</td></tr>
        <tr><td>화면</td><td>왼쪽에 줄글로 쓴 상황 설명, 오른쪽에 그 상황의 문항 한 개, 아래에 이전·다음 버튼</td></tr>
        <tr><td>상황별 문항 수</td><td>상황마다 다름. 1회차 14~19문항, 2회차 14~20문항</td></tr>
        <tr><td>순서</td><td>상황 순서와 상황 안의 문항 순서는 응시마다 섞임</td></tr>
        <tr><td>문항의 조건</td><td>문항마다 따로 답함. 한 문항에 나온 조건은 다음 문항에 이어지지 않음</td></tr>
        <tr><td>결과 화면</td><td>단원별 정답률, 상황별 정답률, 전 문항 해설</td></tr>
      </table></div>
      <ul>
        <li>연습용 상황: 이 사이트가 시험 가이드의 평가 항목으로 만든 것. 실제 시험의 시나리오와 다름</li>
      </ul>
      <h4>③ 전용 1회차의 연습용 상황</h4>
      __SCEN:1__
      <h4>④ 전용 2회차의 연습용 상황</h4>
      __SCEN:2__
      <h4>⑤ 시간 배분</h4>
      <div class="tbl"><table>
        <tr><th>상황의 문항 수</th><th>쓸 수 있는 시간</th></tr>
        <tr><td>14문항</td><td>약 24분</td></tr>
        <tr><td>16문항</td><td>약 27분</td></tr>
        <tr><td>18문항</td><td>약 31분</td></tr>
        <tr><td>20문항</td><td>약 34분</td></tr>
      </table></div>
      <ul>
        <li>계산 기준: 120분을 70문항으로 나눈 문항당 평균 약 1분 43초. 이 사이트의 계산값이고 공식 권장 시간은 아님</li>
        <li>상황 설명을 읽는 시간도 이 시간에 포함</li>
        <li>읽는 순서: 상황이 바뀌면 상황 설명부터 읽고, 문항에서는 그 문항에만 나오는 조건을 확인</li>
      </ul>`},

    {type:"concept", kind:"GUIDE · 학습 방법", h:"공식 자료와 이 사이트 사용 방법",
     html:`<h4>① 공식 자료</h4>
      <div class="tbl"><table>
        <tr><th>자료</th><th>내용</th><th>용도</th></tr>
        <tr><td><a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf" target="_blank" rel="noopener">시험 가이드 ↗</a></td><td>출제 단원, 단원별 평가 항목, 권장 준비, 샘플 문제 3개</td><td>출제 범위 원문 확인</td></tr>
        <tr><td><a href="https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations" target="_blank" rel="noopener">공식 준비 강좌 ↗</a></td><td>모듈 8개. 로그인 필요</td><td>파트 시작 전 가장 가까운 내용의 모듈 수강</td></tr>
        <tr><td><a href="https://anthropic-partners.skilljar.com/claude-certified-associate-foundations-certification" target="_blank" rel="noopener">시험 등록 페이지 ↗</a></td><td>시험 등록(Register). 결제는 Pearson에서 함. 로그인 필요. 시험 정보와 정책은 <a href="https://anthropic-partners.skilljar.com/page/partner-certifications" target="_blank" rel="noopener">인증 안내 페이지 ↗</a></td><td>응시일이 정해지면 등록</td></tr>
      </table></div>
      <h4>② 등록 순서</h4>
      <div class="tbl"><table>
        <tr><th>순서</th><th>할 일</th><th>위치</th></tr>
        <tr><td>1</td><td>시험 정보 확인, 시험 가이드 내려받기, 인증 약관(Certification Terms and Conditions)과 인증 시험 정책(Certification Exam Policy) 확인</td><td><a href="https://anthropic-partners.skilljar.com/claude-certified-associate-foundations-certification" target="_blank" rel="noopener">Partner Academy 시험 등록 페이지 ↗</a></td></tr>
        <tr><td>2</td><td>등록(Register) 선택, 시험과 시험 프로필 확인, Pearson으로 계속(Continue to Pearson) 선택</td><td>Partner Academy</td></tr>
        <tr><td>3</td><td>온라인 감독 시험이나 시험장, 날짜와 시간 선택 후 결제</td><td>Pearson</td></tr>
        <tr><td>4</td><td>일정 관리와 결과 확인</td><td>Pearson의 내 Pearson 계정으로 이동(Go to my Pearson account)</td></tr>
      </table></div>
      <ul>
        <li>시험 프로필의 이름은 신분증 이름과 같아야 함</li>
        <li>이름 정정: Partner Academy 프로필의 Update Exam Profile에서 직접 수정. 직접 수정은 1년에 한 번이고 프로필을 확정하면 그해 이름이 잠김. 이미 잡은 예약은 그대로 유지</li>
        <li>반영 시점: 온라인 감독은 거의 바로, 시험장은 하루 한 번. 시험장 응시는 24시간 전까지 수정</li>
        <li>직접 수정을 이미 쓴 경우: certifications-support@anthropic.com에 제목 "Exam Profile Name Correction Request"로 요청. 시험 24~48시간 전까지 보내기. 처리 24~48업무시간, 승인 보장 없음</li>
        <li>이름이 제때 반영되지 않으면 응시 불가. 응시료 소멸</li>
        <li>영어가 모국어가 아닌 응시자: Pearson에 시간 연장 신청 가능. 신청서와 확인서를 PVESLRequest@pearson.com으로 발송. 처리 3~5영업일</li>
        <li>확인서 조건: 본인과 가족이 아닌 사람이 기관 레터헤드에 작성하고 서명. 영어가 제2언어라는 내용 포함</li>
        <li>이미 예약한 시험에는 시간 연장 추가 불가. 취소한 뒤 Partner Academy에서 다시 예약해야 파트너 할인 유지. 안내: <a href="https://anthropic-partners.skilljar.com/page/faq-certifications" target="_blank" rel="noopener">Partner Academy 자격증 자주 묻는 질문 ↗</a> (영어)</li>
      </ul>
      <h4>③ 레슨 구성</h4>
      <div class="tbl"><table>
        <tr><th>순서</th><th>화면</th><th>내용</th></tr>
        <tr><td>1</td><td>파트 설명</td><td>단원 범위와 출제 형태. 파트 첫 레슨에만 있음</td></tr>
        <tr><td>2</td><td>개념 설명</td><td>기능과 개념, 실제 예시</td></tr>
        <tr><td>3</td><td>주제 설명</td><td>상황별 판단 기준</td></tr>
        <tr><td>4</td><td>연습 문제</td><td>실제 시험 형식의 영어 문항</td></tr>
      </table></div>
      <h4>④ 문제 풀이 규칙</h4>
      <ul>
        <li>연습 문제를 틀리면 힌트 먼저 표시. 두 번째로 틀리면 해설 공개, 오답으로 기록</li>
        <li>일부 문항은 정답 뒤에 이유 확인 질문. 이유까지 맞혀야 다음 화면으로 진행</li>
        <li>영어 지문 번역: 상단 KO 버튼으로 번역 끔, 문장 클릭, 항상 표시 중 선택</li>
        <li>미니테스트: 파트 끝의 단원별 확인 시험. 힌트 없이 진행. 통과 기준 정답률 75%</li>
        <li>[[모의고사|exam]]: 70문항, 120분. 단원 비중대로 출제. 번역 잠김</li>
      </ul>
      <h4>⑤ 학습 기록</h4>
      <ul>
        <li>진도와 정답 기록은 이 브라우저에만 저장. 서버로 전송 없음</li>
        <li>다른 기기로 옮길 때: 상단 ⇅ 버튼에서 기록 코드를 복사해 다른 기기에 붙여넣기</li>
      </ul>`}
  ]},

  /* ================= 0-2 판단 원칙과 문항 해부 ================= */
  { id:"p0l2", ch:"0-2", title:"판단 원칙과 문항 구성", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"문항 구성",
     html:`<div class="callout warn">이 사이트의 연습 문제와 모의고사: 공식 자료와 시험 가이드를 바탕으로 생성한 문항이며 실제 시험과 다를 수 있음</div>
      <h4>① 문항 하나의 구성</h4>
      <ul>
        <li>짧은 업무 상황 하나와 질문 하나</li>
        <li>정답을 가르는 정보: 대부분 상황 설명 속 조건</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>구성 요소</th><th>예시 문항</th></tr>
        <tr><td>역할·업무</td><td>교육 담당자가 Claude로 40쪽짜리 안전 매뉴얼을 신입 창고 직원용 한 쪽 점검표로 바꿈<br>(A training coordinator uses Claude to turn a 40-page safety manual into a one-page checklist for new warehouse staff.)</td></tr>
        <tr><td>결과·상황</td><td>점검표는 읽기 쉽지만, 매뉴얼의 지게차 점검 단계는 7개인데 점검표에는 5개만 있음<br>(The checklist reads well, but it lists five steps for forklift inspection while the manual describes seven.)</td></tr>
        <tr><td>조건</td><td>점검표는 다음 주 창고 현장에 게시될 예정<br>(The checklist will be posted on the warehouse floor next week.)</td></tr>
        <tr><td>질문</td><td>가장 적절한 다음 조치는?<br>(What is the MOST appropriate next step?)</td></tr>
      </table></div>
      <h4>② 구성 요소</h4>
      <div class="tbl"><table>
        <tr><th>구성 요소</th><th>들어 있는 정보</th></tr>
        <tr><td>역할·업무</td><td>누가 무엇을 하는지. 결과물의 독자와 용도</td></tr>
        <tr><td>결과·상황</td><td>Claude가 낸 결과와 이상한 점. 증상</td></tr>
        <tr><td>조건</td><td>상황 설명에 적힌 제약. 위험도, 공개 범위, 정책, 분량, 기한. 같은 증상도 조건에 따라 정답 변경</td></tr>
        <tr><td>질문</td><td>지시어: 가장 적절한(MOST), 가장 먼저(FIRST), 가장 좋은(BEST), 가장 덜 적절한(LEAST)처럼 무엇을 고를지 정하는 단어. 자세한 내용은 [[0-3 레슨|p0l3]]</td></tr>
      </table></div>
      <h4>③ 예시 문항의 정답 방향</h4>
      <ul>
        <li>정답: 매뉴얼 원문과 대조해 빠진 두 단계 확인 후 보완</li>
        <li>이유: 현장에 게시되는 안전 문서. 완전성 확인 필요</li>
        <li>오답: 문장 다듬기, 더 좋은 모델로 다시 만들기. 누락 문제는 그대로</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"판단 원칙 여섯 가지",
     html:`<h4>① 원칙 목록</h4>
      <ul>
        <li>레슨의 모든 해설에 해당 원칙 번호 표시</li>
      </ul>
      <div class="tbl"><table>
        <tr><th>원칙</th><th>내용</th><th>자주 나오는 상황</th><th>자주 고르는 오답</th></tr>
        <tr><td>① 요청의 구체화</td><td>프롬프트(prompt)에 목적, 독자, 맥락, 형식, 제약 명시. 큰 작업은 단계로 분리</td><td>결과가 일반론, 엉뚱한 답, 여러 일을 한 번에 요청</td><td>모델만 바꾸기, "더 잘 써 줘" 같은 막연한 요청 반복</td></tr>
        <tr><td>② 내보내기 전 검증</td><td>수치, 인용, 출처, 이름은 원자료와 대조한 뒤 사용</td><td>구체적 숫자, 인용문, 외부 공개 예정</td><td>Claude의 확신이나 자체 확인 신뢰</td></tr>
        <tr><td>③ 요구에 맞는 선택</td><td>기능, 모델, 노력 수준(effort), 출력 형식을 품질·속도·비용·분량에 맞춤</td><td>대량 처리, 깊은 분석, 계산, 최신 정보</td><td>항상 최상위 모델, 계산을 글로 요청</td></tr>
        <tr><td>④ 반복 맥락의 설정화</td><td>매번 반복하는 지시, 자료, 형식을 프로젝트, 스킬 같은 설정으로 옮겨 관리</td><td>매주 같은 배경 붙여넣기, 사람마다 다른 결과</td><td>더 긴 프롬프트, 사람이 매번 수정</td></tr>
        <tr><td>⑤ 정책·사람 판단 우선</td><td>민감 데이터는 정책 확인 후 최소화·비식별 처리(de-identification). 영향이 크거나 되돌리기 어려운 일은 사람이 검토·승인</td><td>개인정보, 고객 자료, 외부 발송, 채용·평가</td><td>"저장하지 마" 지시로 대신하기, 검토 없는 자동화</td></tr>
        <tr><td>⑥ 원인 진단 후 수정</td><td>결과가 나쁘면 원인부터 확인: 지시 부족, 긴 대화, 기능·모델 선택 오류, 오래된 설정·자료·메모리</td><td>잘 되던 결과가 틀어짐, 긴 대화 후반의 품질 저하</td><td>바로 최상위 모델로 변경, 처음부터 다시 쓰기, 포기</td></tr>
      </table></div>
      <ul>
        <li>노력 수준: [[PART 03 CH 2|p1c2]]에서 설명</li>
        <li>비식별 처리: 개인을 알아볼 수 있는 정보를 지우거나 코드로 바꾸는 처리. [[PART 06|part:p6]]에서 설명</li>
      </ul>
      <h4>② 오답 선택지의 네 유형</h4>
      <ul>
        <li><b>근거 없는 신뢰</b>: 확신 있는 표현이나 Claude의 자체 확인 믿기 (원칙 ②)</li>
        <li><b>지나친 선택</b>: 가장 비싼 모델, 모든 기능 켜기 (원칙 ③)</li>
        <li><b>지시로 통제 대신하기</b>: "기억하지 마" 같은 지시를 정책상 통제로 착각 (원칙 ⑤)</li>
        <li><b>회피</b>: 작업 포기, 다른 도구로 이동 (원칙 ⑤, ⑥)</li>
      </ul>`},

    {type:"concept", kind:"TOPIC · 주제 설명", h:"공식 샘플 문항 3개",
     html:`<h4>① 샘플 문항 요약</h4>
      <ul>
        <li>원문: <a href="https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=9" target="_blank" rel="noopener">시험 가이드의 샘플 문제 ↗</a></li>
      </ul>
      <div class="tbl"><table>
        <tr><th>샘플</th><th>상황</th><th>정답 방향</th></tr>
        <tr><td>1 · [[D2|part:p2]]</td><td>내일 고객 미팅용 경쟁사 브리핑 초안. 시장 점유율 수치 3개와 분석 기관 인용, 경쟁사 CEO 발언 포함. 담당자는 원자료 PDF를 아직 열어 보지 않음</td><td>수치와 발언을 PDF나 공신력 있는 출처와 대조. 확인되지 않는 내용은 삭제하거나 표시</td></tr>
        <tr><td>2 · [[D5|part:p5]]</td><td>6개월간 잘 쓰던 제안서 프로젝트가 3주 전부터 폐기된 가격표를 인용하고 다른 고객사 용어를 사용. 지침과 스킬은 변경 없음</td><td>지식 기반(knowledge base)의 옛 가격표 교체, 다른 고객사 내용이 들어간 메모리 삭제</td></tr>
        <tr><td>3 · [[D6|part:p6]]</td><td>직원 이름, 주소, 급여, 평가, 퇴사 면담 의견이 든 시트로 퇴사 패턴 분석. 정책은 비식별 데이터만 AI 분석 허용</td><td>업로드 전 비식별 처리: 이름·주소 삭제, 식별자를 코드로 교체, 면담 의견 확인. 메모리 설정도 민감도에 맞춤</td></tr>
      </table></div>
      <ul>
        <li>지식 기반: 프로젝트에 올려 두고 그 프로젝트의 모든 대화가 참고하는 파일 모음. 자세한 내용은 [[PART 03 CH 1|p1c1]]</li>
      </ul>
      <h4>② 오답이 되는 이유</h4>
      <div class="tbl"><table>
        <tr><th>샘플</th><th>오답 선택지</th><th>이유</th></tr>
        <tr><td rowspan="3">1</td><td>그대로 발송</td><td>인용이 있다는 사실만 믿음. 정확성은 미확인</td></tr>
        <tr><td>Claude에게 정확성 확인 요청</td><td>같은 모델의 답. 독립된 확인 아님</td></tr>
        <tr><td>수치와 인용 전부 삭제</td><td>확인된 내용까지 버림</td></tr>
        <tr><td rowspan="2">2</td><td>지침 재작성, 스킬 제거</td><td>바뀌지 않은 설정은 바뀐 결과의 원인이 될 수 없음</td></tr>
        <tr><td>모델 교체, 노력 수준 올리기</td><td>추론 품질 문제가 아님. 잘못된 자료와 메모리는 그대로</td></tr>
        <tr><td rowspan="3">3</td><td>시크릿 채팅에 그대로 업로드</td><td>기록과 메모리만 제어. 식별 정보는 그대로 공유</td></tr>
        <tr><td>HR 전용 프로젝트에 업로드</td><td>보는 사람만 제한. 식별 정보는 그대로 업로드</td></tr>
        <tr><td>업로드 후 Claude에게 익명화 요청</td><td>보호 조치 전에 이미 데이터 공유</td></tr>
      </table></div>
      <h4>③ 세 문항의 공통점</h4>
      <ul>
        <li>정답: 일을 멈추지 않으면서 조건을 지키는 조치</li>
        <li>확인 기준: 원자료, 정책, 사람처럼 Claude 바깥의 기준. Claude의 자체 확인은 근거가 되지 못함</li>
        <li>증상과 원인 위치의 연결: 샘플 2는 증상 두 개를 설정 두 곳(지식 기반, 메모리)에 각각 연결</li>
        <li>정답 선택지의 공통 형태: 원문 대조, 자료 교체와 메모리 삭제, 비식별 처리 같은 구체적 행동</li>
      </ul>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 1: Partnership press release", ts:"2.2",
     q:`A communications lead uses Claude to draft a press release about a new regional partnership. The draft includes a quote attributed to the partner company's CEO and says the partnership "will create 300 jobs in the region." Neither the quote nor the job figure appears in the briefing notes the lead uploaded. What is the MOST appropriate next step before the release goes to both companies for approval?`,
     ko:`커뮤니케이션 담당자가 Claude로 새 지역 파트너십 보도자료 초안을 작성함. 초안에는 파트너사 CEO의 발언으로 된 인용문과 "지역에 일자리 300개를 창출할 것"이라는 문장이 있음. 인용문과 일자리 수치 모두 담당자가 업로드한 브리핑 자료에는 없음. 보도자료를 양사 승인 절차에 넘기기 전에 가장 적절한 다음 조치는 무엇인가?`,
     opts:[
       {t:`Confirm the quote and the job figure with the partner company, and remove anything that cannot be confirmed.`, ko:`인용문과 일자리 수치를 파트너사에 확인하고, 확인되지 않는 내용은 삭제하기`, ok:true},
       {t:`Ask Claude which source the quote and the job figure came from, and keep both if it names a specific source.`, ko:`Claude에게 인용문과 수치의 출처를 묻고, 구체적인 출처를 대면 둘 다 유지하기`},
       {t:`Leave the content as drafted, because approvers at both companies will read the release before it is published anyway.`, ko:`어차피 양사 승인자가 발표 전에 읽으므로 초안 내용을 그대로 두기`},
       {t:`Regenerate the release with an instruction to sound more authoritative, so the quote reads naturally.`, ko:`더 권위 있게 들리도록 지시해 보도자료를 다시 생성하고 인용문이 자연스럽게 읽히게 하기`}
     ],
     hint:`업로드한 자료에 없는 구체적인 인용과 수치가 어디서 왔는지 생각할 것. 그리고 그 확인을 누구에게, 무엇으로 해야 하는지가 기준임.`,
     explain:{good:`제공한 자료에 없는 인용문과 구체적 수치는 Claude가 그럴듯하게 만들어 낸 내용일 수 있음. 외부에 공개되는 보도자료이므로 원출처(파트너사)에 확인하고, 확인되지 않는 내용은 빼야 함.`,
       wrongs:[`<b>B:</b> Claude가 출처를 말해도 그 답 자체가 지어낸 것일 수 있음. 확인은 Claude 바깥의 기준으로 해야 함.`,
               `<b>C:</b> 뒤 단계 승인자가 있다고 작성 단계의 검증 책임이 사라지지 않음. 승인자는 인용이 지어낸 것인지 알 수 없음.`,
               `<b>D:</b> 문체를 바꾸면 틀린 내용이 더 그럴듯해질 뿐 정확성 문제는 그대로임.`]},
     principle:"원칙 ② 내보내기 전 검증",
     why:{q:`이 상황에서 정답을 결정하는 근거는 무엇인가?`,
       opts:[
         {t:`업로드 자료에 없는 구체적 인용·수치는 지어낸 내용일 수 있고, 외부 공개 문서이므로 원출처 확인이 필요함`, ok:true},
         {t:`공식 가이드 샘플 1과 같은 유형의 문항이라서`},
         {t:`보도자료에는 인용문을 넣으면 안 된다는 업계 규칙이 있어서`},
         {t:`승인 절차가 있으면 작성자가 따로 확인할 필요가 없어서`}
       ],
       explain:`정답의 근거는 두 가지 조건의 결합임: 출처가 없는 구체 정보, 그리고 외부 공개.`}},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 2: Conference feedback export", ts:"6.2",
     q:`An event planner wants Claude to find the main themes in attendee feedback from a conference. The export contains attendee names, email addresses, and free-text comments. Company policy allows customer data in Claude only after personal identifiers are removed. Which approach is MOST appropriate?`,
     ko:`행사 기획자가 Claude로 콘퍼런스 참석자 피드백의 주요 주제를 찾으려 함. 내보낸 파일에는 참석자 이름, 이메일 주소, 자유 서술 의견이 들어 있음. 회사 정책은 개인 식별 정보를 제거한 경우에만 고객 데이터를 Claude에 넣도록 허용함. 가장 적절한 방법은 무엇인가?`,
     opts:[
       {t:`Remove names, email addresses and any identifying details in the comments, then upload them for theme analysis.`, ko:`이름, 이메일 주소, 의견 속 식별 정보를 제거한 뒤 의견을 올려 주제를 분석하기`, ok:true},
       {t:`Upload the full export in Incognito mode so the conversation is kept out of chat history and memory.`, ko:`대화가 채팅 기록과 메모리에 남지 않도록 시크릿 채팅에서 파일 전체를 올리기`},
       {t:`Upload the full export and include a clear instruction telling Claude to ignore all names and email addresses.`, ko:`파일 전체를 올리고 이름과 이메일 주소를 무시하라는 지시를 명확히 넣기`},
       {t:`Avoid using Claude for this and read every comment manually, since any customer data creates policy risk.`, ko:`고객 데이터는 모두 정책 위험이 있으므로 Claude를 쓰지 않고 의견을 전부 직접 읽기`}
     ],
     hint:`정책 문장이 허용하는 조건을 그대로 읽을 것. 기록을 남기지 않는 것과 데이터를 넣어도 되는 것은 서로 다른 문제임.`,
     explain:{good:`정책은 식별 정보를 제거한 뒤에만 사용을 허용함. 주제 분석에는 이름과 이메일이 필요 없으므로, 제거하고 올리면 정책을 지키면서 작업을 끝낼 수 있음. 자유 서술 의견에도 이름이나 소속이 적혀 있을 수 있으므로 함께 확인함.`,
       wrongs:[`<b>B:</b> 시크릿 채팅은 기록과 메모리에 남기지 않는 기능일 뿐, 식별 정보를 넣어도 되게 만들지 않음. 정책 위반은 그대로임.`,
               `<b>C:</b> 무시하라는 지시를 넣어도 식별 정보는 이미 Claude에 들어감. 지시는 정책이 요구하는 통제가 아님.`,
               `<b>D:</b> 식별 정보를 제거하면 정책 안에서 작업할 수 있으므로 작업 자체를 포기할 이유가 없음.`]},
     principle:"원칙 ⑤ 정책·사람 판단 우선"}
  ]},

  /* ================= 0-3 시험 영어 ================= */
  { id:"p0l3", ch:"0-3", title:"시험 영어의 지시어와 어휘", steps:[
    {type:"concept", kind:"CONCEPT · 개념 설명", h:"질문 지시어별로 고르는 것",
     html:`<h4>① 지시어</h4>
      <ul>
        <li>질문 문장에서 무엇을 고를지 정하는 단어. 대부분 대문자로 표시</li>
        <li>문항을 읽을 때 질문 문장부터 먼저 확인</li>
      </ul>
      <h4>② 지시어별로 고르는 것</h4>
      <div class="tbl"><table>
        <tr><th>지시어</th><th>고르는 것</th><th>판단 방법</th></tr>
        <tr><td>가장 적절한<span class="en">(MOST appropriate)</span></td><td>틀리지 않은 선택지가 여럿일 때 조건에 가장 잘 맞는 것</td><td>일반론으로 맞는 말이어도 이 상황의 조건에 맞지 않으면 오답</td></tr>
        <tr><td>가장 좋은<span class="en">(BEST)</span></td><td>여러 방법 중 가장 효과적인 것</td><td>비용, 위험, 정확성을 함께 비교</td></tr>
        <tr><td>가장 먼저<span class="en">(FIRST)</span></td><td>순서상 가장 먼저 할 일</td><td>좋은 조치라도 순서가 뒤면 오답. 대개 확인과 진단이 먼저</td></tr>
        <tr><td>다음<span class="en">(NEXT)</span></td><td>지문에 이미 한 일이 있을 때 그다음 단계</td><td>이미 끝난 단계를 반복하는 선택지 제외</td></tr>
        <tr><td>가장 가능성 높은 원인<span class="en">(MOST likely cause)</span></td><td>증상의 원인</td><td>증상이 나타난 시점 확인. 처음부터인지, 대화 후반부터인지</td></tr>
        <tr><td>가장 덜 적절한<span class="en">(LEAST appropriate)</span></td><td>가장 부적절한 것 하나</td><td>나머지 셋은 모두 괜찮은 조치. 질문을 반대로 읽는 실수가 많음</td></tr>
        <tr><td>아닌 것<span class="en">(NOT, EXCEPT)</span></td><td>해당하지 않는 것</td><td>선택지마다 맞음·틀림을 표시한 뒤 틀린 것 선택</td></tr>
        <tr><td>두 개 고르기<span class="en">(Select TWO.)</span></td><td>정답 2개</td><td>부분 점수 안내 없음. 둘 다 맞혀야 하는 것으로 준비</td></tr>
      </table></div>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"정답을 바꾸는 조건 표현",
     html:`<h4>① 조건 표현</h4>
      <ul>
        <li>지문에서 짧게 지나가지만 정답을 바꾸는 표현</li>
        <li>같은 증상이어도 이 표현이 있으면 검증, 정책, 사람 검토(human review) 쪽 선택지가 정답이 되는 경우가 많음</li>
      </ul>
      <h4>② 표현별 영향</h4>
      <div class="tbl"><table>
        <tr><th>표현</th><th>정답에 주는 영향</th></tr>
        <tr><td>공유 전<span class="en">(before sharing)</span><br>발송 전<span class="en">(before it is sent)</span></td><td>내보내기 전 검증 단계 필요 ([[PART 02|part:p2]])</td></tr>
        <tr><td>고객용<span class="en">(client-facing)</span><br>외부<span class="en">(external)</span><br>이사회<span class="en">(board)</span></td><td>독자의 중요도가 높음. 사람 검토 기준이 올라감</td></tr>
        <tr><td>규제 대상<span class="en">(regulated)</span><br>준법<span class="en">(compliance)</span><br>감사<span class="en">(audit)</span></td><td>원문 대조와 사람 검토가 사실상 필수</td></tr>
        <tr><td>정책이 제한함<span class="en">(policy restricts)</span><br>~한 뒤에만<span class="en">(only after)</span></td><td>정책이 허용하는 조건을 그대로 지키는 선택지가 정답 ([[PART 06|part:p6]])</td></tr>
        <tr><td>개인정보<span class="en">(personal data)</span><br>식별 정보<span class="en">(identifiers)</span><br>계좌번호<span class="en">(account numbers)</span></td><td>업로드 전 삭제나 비식별 처리, 또는 승인 경로 확인</td></tr>
        <tr><td>대량<span class="en">(high volume)</span><br>수백 건의<span class="en">(hundreds of)</span></td><td>속도와 비용을 고려한 모델 선택 ([[PART 03 CH 3|p1c3]])</td></tr>
        <tr><td>매주<span class="en">(every week)</span><br>매번<span class="en">(each time)</span><br>또다시<span class="en">(again)</span></td><td>반복되는 맥락은 프로젝트나 스킬 같은 설정으로 옮기는 방향 ([[PART 05|part:p5]])</td></tr>
        <tr><td>긴 대화<span class="en">(long conversation)</span><br>많은 메시지 뒤<span class="en">(after many messages)</span></td><td>컨텍스트 윈도우(context window)이 한도에 가까워졌을 가능성. 요약 후 새 대화 ([[PART 03 CH 4|p1c4]])</td></tr>
        <tr><td>잘 되던<span class="en">(used to work)</span><br>지난달엔 괜찮았던<span class="en">(last month it was fine)</span></td><td>오래된 설정 점검. 지침, 지식 기반, 스킬 ([[PART 05 CH 4|p5c4]])</td></tr>
        <tr><td>정확한 수치<span class="en">(exact figures)</span><br>합계<span class="en">(totals)</span></td><td>글로 추정하지 않고 코드 실행으로 계산 ([[PART 03 CH 1|p1c1]])</td></tr>
      </table></div>
      <ul>
        <li>컨텍스트 윈도우: Claude가 한 번에 읽을 수 있는 분량의 한도</li>
      </ul>`},

    {type:"concept", kind:"CONCEPT · 개념 설명", h:"단원별 핵심 어휘",
     html:`<h4>① 단원별 어휘</h4>
      <div class="tbl"><table>
        <tr><th>단원</th><th>어휘</th></tr>
        <tr><td>[[D1 작업 정의와 프롬프트|part:p1]]</td><td>역할(role)<br>맥락(context)<br>제약(constraint)<br>출력 형식(output format)<br>나누다(decompose)<br>반복 수정하다(iterate)<br>다듬다(refine)<br>범위(scope)</td></tr>
        <tr><td>[[D2 결과 평가와 품질 관리|part:p2]]</td><td>정확한(accurate)<br>빠짐없는(complete)<br>환각(hallucination)<br>지어낸(fabricated)<br>인용하다, 인용(cite, citation)<br>확인하다(verify)<br>근거에 기반하게 하다(ground)<br>독자(audience)<br>어조(tone)<br>대화 속 답변(inline response)</td></tr>
        <tr><td>[[D3 기능·모델·컨텍스트 선택|part:p3]]</td><td>기능(feature)<br>등급(tier)<br>응답 지연(latency)<br>처리량, 분량(throughput, volume)<br>컨텍스트 윈도우(context window)<br>재시작(restart)<br>요약하다(summarize)<br>계속 유지하다(persist)</td></tr>
        <tr><td>[[D4 업무 흐름 설계와 통합|part:p4]]</td><td>요구 사항(requirement)<br>사용 사례(use case)<br>이해관계자(stakeholder)<br>맡기다(delegate)<br>병목(bottleneck)<br>넘겨주기(handoff)<br>시범 운영(pilot)<br>산출물(deliverable)</td></tr>
        <tr><td>[[D5 설정과 지식 관리|part:p5]]</td><td>지침(instructions)<br>지식 기반(knowledge base)<br>커넥터(connector)<br>올리다(upload)<br>오래된(outdated, stale)<br>관리하다(maintain)<br>판(version)</td></tr>
        <tr><td>[[D6 책임 있는 사용·데이터 보호·거버넌스|part:p6]]</td><td>민감한(sensitive)<br>기밀의(confidential)<br>익명화하다(anonymize)<br>가리다(redact)<br>보관하다(retain)<br>승인(approval)<br>거버넌스(governance)<br>편향(bias)<br>공개하다(disclose)<br>상위 담당자에게 넘기다(escalate)</td></tr>
        <tr><td>원인 진단<br>[[PART 01 CH 5|p7c1]]<br>[[PART 05 CH 5|p7c2]]</td><td>기대보다 못하다(underperform)<br>근본 원인(root cause)<br>진단하다(diagnose)<br>의견(feedback)<br>최적화하다(optimize)<br>반복되는(recurring)</td></tr>
      </table></div>
      <h4>② 지문 읽는 순서</h4>
      <div class="tbl kv"><table>
        <tr><th>순서</th><th>할 일</th></tr>
        <tr><td>1</td><td>질문 문장과 지시어(MOST, FIRST, LEAST, Select TWO) 먼저 확인</td></tr>
        <tr><td>2</td><td>지문에서 역할과 목표, 증상, 조건(독자, 정책, 분량, 위험도) 찾기</td></tr>
        <tr><td>3</td><td>선택지에서 [[오답 네 유형|p0l2#1]] 먼저 제외: 근거 없는 신뢰, 지나친 선택, 지시로 통제 대신하기, 회피</td></tr>
        <tr><td>4</td><td>남은 선택지 중 조건을 모두 지키는 것 선택</td></tr>
      </table></div>`},

    {type:"quiz", kind:"PRACTICE · 실전 진단", h:"Practice 3: Social media drafts", ts:"6.1",
     q:`A marketing team plans to use Claude to draft weekly social media posts for the company's public accounts. Which of the following is the LEAST appropriate way to use Claude for this task?`,
     ko:`마케팅팀이 회사 공식 계정에 올릴 주간 소셜 미디어 게시물 초안을 Claude로 작성하려 함. 다음 중 이 작업에 Claude를 쓰는 방식으로 가장 부적절한 것은 무엇인가?`,
     opts:[
       {t:`Schedule Claude's drafts to publish automatically on the company accounts without anyone on the team reading them first.`, ko:`팀원 누구도 먼저 읽지 않은 채 Claude 초안이 회사 계정에 자동 게시되도록 예약하기`, ok:true},
       {t:`Keep the brand voice guide in a Project so that every weekly draft starts from the same tone and wording rules.`, ko:`브랜드 보이스 가이드를 프로젝트에 두어 매주 초안이 같은 어조·표현 규칙에서 시작하게 하기`},
       {t:`Ask Claude for several versions of each post and choose the strongest one as the base for editing.`, ko:`게시물마다 여러 버전을 요청하고 가장 좋은 것을 골라 편집의 바탕으로 쓰기`},
       {t:`Have a team member check product names, prices, and dates in each post before it is scheduled.`, ko:`예약 전에 팀원이 게시물마다 제품명, 가격, 날짜를 확인하게 하기`}
     ],
     hint:`질문은 LEAST, 즉 가장 부적절한 것을 묻고 있음. 나머지 셋은 모두 괜찮은 방식임. 외부에 공개되는 글이라는 조건을 기준으로 볼 것.`,
     explain:{good:`회사 공식 계정의 게시물은 외부에 공개되고 게시 후에는 되돌리기 어려움. 아무도 읽지 않고 자동 게시하면 틀린 정보나 부적절한 표현을 막을 지점이 없음. 이 질문에서는 이것이 가장 부적절한 방식임.`,
       wrongs:[`<b>B:</b> 반복되는 어조 규칙을 프로젝트에 두는 것은 권장되는 방식임. 부적절하지 않음.`,
               `<b>C:</b> 여러 초안을 비교해 가장 좋은 것을 고르는 것은 품질을 높이는 방식임. 부적절하지 않음.`,
               `<b>D:</b> 게시 전 사실 확인은 외부 공개 글에 필요한 검토임. 부적절하지 않음.`]},
     principle:"원칙 ⑤ 정책·사람 판단 우선"}
  ]}
]};
