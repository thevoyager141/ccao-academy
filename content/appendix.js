/* 부록: 판단 원칙 · 단원별 선택표 */
window.CCAO_APPENDIX = {

pairs: `
<div class="tbl"><table>
<tr><th>단원</th><th>헷갈리는 두 개념</th><th>갈리는 기준</th><th>시험에 나오는 함정 보기</th></tr>
<tr><td>D1</td><td><b>같은 대화에서 고쳐 묻기 / 새 대화로 다시 시작</b></td><td>빠진 정보만 보태면 되는 경우는 같은 대화에서 고침. 대화가 크게 어긋났거나 잘못된 전제가 계속 따라오면 새 대화를 열고 필요한 내용만 다시 줌</td><td>같은 대화에서 같은 지시를 더 세게 반복하는 보기</td></tr>
<tr><td>D1</td><td><b>명세 부족 / 대화가 너무 길어짐</b></td><td>새 대화의 첫 응답부터 틀리면 요청에 정보가 빠진 것임. 대화 후반부터 틀리기 시작하면 대화가 길어진 탓이라 요약해서 새 대화로 옮김</td><td>증상이 나온 시점을 보지 않고 모델부터 바꾸는 보기</td></tr>
<tr><td>D1</td><td><b>한 번에 요청 / 단계별 요청</b></td><td>중간 결과를 확인하고 다음 단계로 넘어가야 하는 일이면 나눠서 요청함. 단계 사이에 확인할 것이 없으면 한 번에 요청해도 됨</td><td>확인 없이 모든 단계를 한 프롬프트에 몰아넣는 보기</td></tr>
<tr><td>D2</td><td><b>Claude에게 다시 확인시키기 / 원자료와 직접 대조</b></td><td>Claude가 스스로 확인한 것은 독립된 검증이 아님. 수치와 인용은 사람이 원자료나 공신력 있는 출처와 맞춰 봐야 함 (공식 샘플 1)</td><td>'검증 완료'라는 문구만 붙이는 보기</td></tr>
<tr><td>D2</td><td><b>확인 안 된 것만 빼기 / 전부 빼기</b></td><td>원자료로 확인되는 내용은 남기고, 확인되지 않는 수치와 인용만 빼거나 표시함. 숫자와 인용을 통째로 지우면 쓸모 있는 내용까지 버림 (공식 샘플 1)</td><td>안전해 보이게 모든 수치를 지우는 보기</td></tr>
<tr><td>D2</td><td><b>수정 후 사용 / 사람의 수정 필요</b></td><td>다시 요청해서 고칠 수 있는 결함이면 수정 후 사용함. 전문 지식이나 사실 확인이 있어야 고칠 수 있으면 사람이 직접 고쳐야 함</td><td>프롬프트를 계속 바꿔 전문 판단까지 해결하려는 보기</td></tr>
<tr><td>D2</td><td><b>내부 초안 / 외부 전달</b></td><td>같은 결과라도 밖으로 나가거나 되돌리기 어려우면 검토를 더 깊게 하고 정해진 사람이 확인함</td><td>용도와 상관없이 같은 깊이로 검토하는 보기</td></tr>
<tr><td>D3</td><td><b>모델 등급 / 노력 수준(effort)</b></td><td>모델은 역량 자체를 고르는 것임. 노력 수준은 같은 모델 안에서 생각의 깊이와 속도, 사용량을 조절함. 둘 다 낡은 자료나 빠진 정보는 고치지 못함 (공식 샘플 2)</td><td>자료 문제를 모델 교체나 노력 수준 올리기로 고치는 보기</td></tr>
<tr><td>D3</td><td><b>채팅의 웹 검색 / 연구(Research)</b></td><td>가벼운 최신 정보 확인은 웹 검색으로 충분함. 여러 출처를 깊이 조사해 종합해야 하면 연구 기능을 씀</td><td>간단한 확인에 연구 기능을 쓰거나, 깊은 조사를 웹 검색 한 번으로 끝내는 보기</td></tr>
<tr><td>D3</td><td><b>메모리 / 프로젝트 지식 기반</b></td><td>메모리는 대화가 바뀌어도 이어지는 사실과 선호를 담음. 지식 기반은 확인해야 할 원문 자료(정책, 가이드)를 담음</td><td>정책 원문을 메모리에 기대는 보기</td></tr>
<tr><td>D3</td><td><b>시크릿 채팅 / 프로젝트의 계정 메모리 끄기</b></td><td>시크릿 채팅은 그 대화를 대화 기록과 메모리에서 뺌. 고객별로 기억을 완전히 나누려면 고객별 프로젝트에서 계정 메모리 사용을 끔</td><td>업무 분리를 시크릿 채팅으로 해결하는 보기</td></tr>
<tr><td>D4</td><td><b>사람 검토 / 사람 유지</b></td><td>사람 검토는 Claude가 만든 결과를 정해진 사람이 쓰기 전에 확인하는 단계임. 승인, 금액 확정, 발송처럼 책임이 걸리거나 되돌릴 수 없는 단계는 사람이 직접 맡음</td><td>되돌릴 수 없는 단계를 '검토 후 자동 실행'으로 두는 보기</td></tr>
<tr><td>D4</td><td><b>AI 실행 / 사람 검토</b></td><td>되돌릴 수 있고 틀려도 손해가 작은 기계적 단계(추출, 규칙 대조)는 Claude가 실행함. 검토자가 실제로 정해져 있지 않으면 사람 검토 단계는 성립하지 않음</td><td>검토자를 정하지 않고 '사람이 확인함'이라고만 적는 보기</td></tr>
<tr><td>D5</td><td><b>프로젝트 지침 / 스킬</b></td><td>지침은 항상 지킬 행동 규칙(출처 표시, 어조, 기본 형식)을 담음. 스킬은 순서가 있는 여러 단계 절차를 담고 계정 단위라 여러 프로젝트에서 다시 씀</td><td>여러 단계 절차를 지침에 길게 적는 보기</td></tr>
<tr><td>D5</td><td><b>프로젝트 지침 / 요청마다 주는 지시</b></td><td>매번 적용할 규칙은 지침에 둠. 이번 요청에만 해당하는 조건은 그 요청에 씀</td><td>일회성 조건을 지침에 넣어 다른 결과까지 바뀌게 하는 보기</td></tr>
<tr><td>D5</td><td><b>파일 업로드 / 커넥터 연결</b></td><td>매번 같은 곳에서 가져오고 자주 바뀌는 데이터는 커넥터로 연결함. 잘 바뀌지 않는 참고 문서는 지식 기반에 올리고, 새 버전을 올리면 이전 버전은 지움</td><td>바뀐 자료를 옛 버전과 함께 쌓아 두는 보기</td></tr>
<tr><td>D5</td><td><b>지침 층 / 자료 층 / 메모리 층</b></td><td>바뀌지 않은 층은 품질이 떨어진 원인이 될 수 없음. 증상(옛 가격표, 다른 고객 용어)이 어느 층에서 왔는지부터 찾음 (공식 샘플 2)</td><td>바뀌지 않은 지침이나 스킬을 고치는 보기</td></tr>
<tr><td>D6</td><td><b>시크릿 채팅 / 데이터 가리기</b></td><td>시크릿 채팅은 보관과 기억만 다룸. Claude에게 무엇이 보이는지는 그대로라 민감한 데이터는 먼저 가리거나 익명화함 (공식 샘플 3)</td><td>시크릿 채팅이라 원본을 그대로 올려도 된다는 보기</td></tr>
<tr><td>D6</td><td><b>업로드 전에 익명화 / 올린 뒤 익명화 요청</b></td><td>올린 뒤에 지우라고 해도 이미 원본이 공유된 상태임. 이름, 주소, 자유 서술 의견처럼 사람을 알아볼 수 있는 내용은 올리기 전에 처리함 (공식 샘플 3)</td><td>Claude에게 올린 뒤 익명화를 맡기는 보기</td></tr>
<tr><td>D6</td><td><b>보는 사람 제한 / 올리는 내용 줄이기</b></td><td>팀 전용 프로젝트는 결과를 볼 사람만 줄임. 식별 정보를 올린다는 사실은 바뀌지 않음 (공식 샘플 3)</td><td>접근 제한만으로 정책을 지켰다고 보는 보기</td></tr>
<tr><td>D6</td><td><b>정책 공백 / 교육 공백</b></td><td>정책에 조항이 없으면 혼자 해석하지 않고 거버넌스 담당에게 물음. 조항이 있는데 사람이 모르면 교육하고 승인 경로를 쉬운 기본값으로 만듦</td><td>비슷한 조항을 넓게 해석해 진행하거나, 정책 문서만 다시 배포하는 보기</td></tr>
<tr><td>D6</td><td><b>조직 정책 허용 / Anthropic 사용 정책</b></td><td>조직 정책이 허용해도 Anthropic 사용 정책이 금지하는 용도는 부적절함</td><td>조직 승인만 근거로 진행하는 보기</td></tr>
</table></div>
<p>정답과 함정 보기는 앞부분이 같고 뒷부분 조건(누가, 언제, 어디까지, 어느 층)만 다른 경우가 많음. 보기를 끝까지 읽고 이 표의 기준으로 갈라 볼 것.</p>`,

principles: `
<div class="tbl"><table>
<tr><th>원칙</th><th>내용</th><th>대표 오답</th></tr>
<tr><td><b>① 요청의 구체화</b></td><td>목적·독자·맥락·형식·제약을 밝힘. 여러 단계가 섞인 일은 단계별로 나누고 중간 결과를 확인함</td><td>모델만 바꾸기, "더 잘 쓸 것" 같은 막연한 요청 반복, 한 프롬프트에 모든 단계 몰아넣기</td></tr>
<tr><td><b>② 내보내기 전 검증</b></td><td>수치·인용·조항 번호·이름은 원문과 대조한 뒤 사용함. 검토 깊이는 위험도에 맞춤</td><td>확신 있는 어조 믿기, Claude에게 자체 평가 요청, 문체만 다듬기</td></tr>
<tr><td><b>③ 요구에 맞는 선택</b></td><td>기능·모델·노력 수준·출력 형식을 품질·속도·비용·분량에 맞춤. 정확한 수치는 코드 실행으로 계산함</td><td>항상 최상위 모델과 최대 노력 수준, 계산을 글로 요청, 모든 기능 켜기</td></tr>
<tr><td><b>④ 반복 맥락의 설정화</b></td><td>매번 반복하는 지시·자료·절차를 프로젝트 지침·지식 기반·스킬로 옮기고 주기적으로 갱신함</td><td>매번 더 긴 프롬프트, 사람이 매번 같은 수정, 낡은 문서 방치</td></tr>
<tr><td><b>⑤ 정책·사람 판단 우선</b></td><td>민감 데이터는 정책 확인 → 최소화·비식별 처리 → 사용. 영향이 크거나 되돌리기 어려운 결정은 사람이 검토·승인. 시스템 연동·운영 같은 기술 구축은 개발 조직에 넘김</td><td>"저장하지 말 것" 지시나 시크릿 채팅으로 정책 대신하기, 검토 없는 자동화</td></tr>
<tr><td><b>⑥ 원인 진단 후 수정</b></td><td>결과가 나쁘면 명세 → 대화 길이 → 기능·모델 → 설정 → 과업 적합성 순으로 원인을 찾음</td><td>바로 최상위 모델로 교체, 처음부터 다시 쓰기, 포기</td></tr>
</table></div>
<p>원칙별 설명과 문항 구성: [[0-2 레슨|p0l2]]</p>`,

cheat: `
<h3>D1 작업 정의와 프롬프트</h3>
<h4>프롬프트 다섯 요소 · [[PART 01 CH 1|p2c1]]</h4>
<div class="tbl kv"><table>
<tr><th>요소</th><th>내용</th></tr>
<tr><td>역할(Role)</td><td>이 작업에서 Claude가 맡을 입장</td></tr>
<tr><td>맥락(Context)</td><td>Claude가 알 수 없는 배경: 독자, 상황, 이전 결정, 원자료. 가장 자주 빠지는 요소</td></tr>
<tr><td>작업(Task)</td><td>분명한 동사 하나로 쓴 행동: 요약, 비교, 작성, 식별</td></tr>
<tr><td>제약(Constraints)</td><td>길이, 어조, 포함·제외 범위</td></tr>
<tr><td>출력 형식(output format)</td><td>표, 글머리 기호, 3문단 메모, 이메일 초안</td></tr>
</table></div>

<h4>작업 유형별 전략 · [[PART 01 CH 3|p2c4]]</h4>
<div class="tbl"><table>
<tr><th>작업 유형</th><th>좁게 정할 것</th><th>맡길 것</th></tr>
<tr><td>분석</td><td>기준·범위·판단 방식</td><td>표현</td></tr>
<tr><td>조사(research)</td><td>질문·출처·인용 요구</td><td>종합 방식</td></tr>
<tr><td>초안 작성</td><td>독자·어조·형식</td><td>문장 선택</td></tr>
<tr><td>브레인스토밍</td><td>목표와 최소한의 기준</td><td>아이디어 수와 방향</td></tr>
</table></div>

<h4>약한 결과의 진단 순서 · [[PART 01 CH 5|p7c1]]</h4>
<div class="flow">
<span class="nd">① 명세<small>다섯 요소 점검</small></span><span class="ar">→</span>
<span class="nd">② 대화 길이<small>요약 후 재시작</small></span><span class="ar">→</span>
<span class="nd">③ 기능·모델<small>계산·깊이</small></span><span class="ar">→</span>
<span class="nd">④ 설정<small>지침·지식 기반·스킬</small></span><span class="ar">→</span>
<span class="nd">⑤ 과업 적합성<small>과업 재구성</small></span>
</div>
<p>앞쪽일수록 확인 비용이 낮음. 앞 단계를 배제한 뒤 다음 단계로 감</p>
<div class="tbl kv"><table>
<tr><th>증상 시점</th><th>먼저 볼 원인</th></tr>
<tr><td>새 대화의 첫 응답부터 틀림</td><td>명세 부족(under-specification)</td></tr>
<tr><td>대화 후반부터 틀림</td><td>컨텍스트 과부하(context overload)</td></tr>
<tr><td>숫자만 틀림, 깊이만 부족함</td><td>기능·모델 선택 오류(wrong feature or model)</td></tr>
<tr><td>예전에는 잘 됐음</td><td>낡은 설정(stale configuration)</td></tr>
<tr><td>어떤 조정으로도 안 됨</td><td>기대 불일치(expectation mismatch). 과업 재구성</td></tr>
</table></div>

<h3>D2 결과 평가와 품질 관리</h3>
<div class="tbl kv"><table>
<tr><th>구분</th><th>내용</th></tr>
<tr><td>[[검토 기준 3가지|p3c1]]</td><td>① 요청한 내용을 빠짐없이 다뤘는가 ② 제공한 원자료와 일치하는가 ③ 전문 기준(단위, 근거, 확인 가능한 인용)을 갖췄는가</td></tr>
<tr><td>판정 3가지</td><td>바로 사용(Ready to use) / 수정 후 사용(Requires revision) / 사람의 수정 필요(Requires human correction)</td></tr>
<tr><td>[[검증 기법|p3c3]]</td><td>제공 자료만 근거로 쓰게 하기, 모르면 모른다고 답하게 하기, 인용 위치 표시, 긴 문서는 관련 문장을 먼저 뽑은 뒤 분석</td></tr>
<tr><td>[[사람 검토 4기준|p3c4]]</td><td>오류 비용(Stakes) · 되돌릴 수 있음(Reversibility) · 청중(Audience) · 규제 노출(Regulatory exposure)</td></tr>
<tr><td>나아지지 않는 반복</td><td>수확 체감(diminishing returns). 프롬프트 반복을 멈추고 직접 편집하며, 고위험 산출물이면 동료·전문가 검토로 넘김</td></tr>
</table></div>

<h4>출력 형식 · [[PART 02 CH 6|p3c6]]</h4>
<div class="tbl"><table>
<tr><th>용도</th><th>형식</th></tr>
<tr><td>대화 안에서 읽고 끝낼 답</td><td>대화 속 답변(inline response)</td></tr>
<tr><td>다듬고 다시 쓸 문서·도구</td><td>아티팩트(Artifacts)</td></tr>
<tr><td>다른 도구나 사람이 바로 받아 쓸 데이터</td><td>구조화 데이터(structured data)</td></tr>
<tr><td>보고·의사결정에 쓰일 수치</td><td>코드 실행(code execution) 계산 결과</td></tr>
<tr><td>정해진 양식의 Word·PowerPoint·Excel·PDF로 전달할 문서</td><td>스킬로 만든 문서(Skill-produced documents)</td></tr>
</table></div>

<h3>D3 기능·모델·컨텍스트 선택</h3>
<h4>작업 진입점과 기능 · [[PART 03 CH 1|p1c1]]</h4>
<div class="tbl"><table>
<tr><th>상황</th><th>선택</th></tr>
<tr><td>한 번 묻고 끝나는 질문, 빠른 초안</td><td>채팅(Chat)</td></tr>
<tr><td>같은 배경 설명을 매번 다시 붙여넣음, 반복 업무, 형식 고정</td><td>프로젝트(Projects): 지침 + 지식 기반</td></tr>
<tr><td>받는 사람이 열어 보고 고쳐 쓸 문서·표·도구</td><td>아티팩트</td></tr>
<tr><td>여러 출처를 깊이 조사해 종합</td><td>연구(Research). 유료 플랜</td></tr>
<tr><td>가벼운 최신 정보 확인</td><td>채팅의 웹 검색(web search)</td></tr>
<tr><td>보고에 쓰일 정확한 수치, 데이터 정리, 차트, 파일 생성</td><td>코드 실행</td></tr>
<tr><td>정해진 절차를 매번 같은 방식으로</td><td>스킬(Skills). 계정 단위라 여러 프로젝트에서 재사용</td></tr>
<tr><td>세션이 바뀌어도 이어져야 하는 사실·선호</td><td>메모리(memory). 고객별로 완전히 분리하려면 고객별 프로젝트에서 "계정 메모리 사용" 끄기</td></tr>
</table></div>

<h4>모델과 노력 수준 · [[PART 03 CH 2|p1c2]], [[CH 3|p1c3]]</h4>
<div class="tbl kv"><table>
<tr><th>선택</th><th>맞는 작업</th></tr>
<tr><td>Haiku</td><td>구조가 명확한 추출·분류를 대량으로. 속도가 중요하고 개별 오류 비용이 낮을 때</td></tr>
<tr><td>Sonnet</td><td>역량과 속도의 균형. 건별 초안·요약·분석·문서 검토처럼 속도도 중요한 일</td></tr>
<tr><td>Opus</td><td>Haiku·Sonnet·Opus 중 가장 철저함. 미묘한 판단, 복잡한 다단계 추론, 모호한 자료, 고객용·고위험 산출물. Anthropic은 대부분의 지식 업무를 Opus에서 시작하라고 안내함. 대신 느림</td></tr>
<tr><td>Fable</td><td>Opus보다 역량이 높은 모델. 플랜에 따라 쓰는 방식이 다르고 사용 한도를 더 빨리 씀</td></tr>
<tr><td>노력 수준(effort)</td><td>같은 모델 안에서 품질과 속도·사용량을 조절. 낮음·중간은 일상적인 작업, 높음은 품질과 속도의 균형, 최대는 가장 깊은 추론이 필요한 작업. 높을수록 오래 걸리고 사용 한도에 빨리 도달 (<a href="https://support.claude.com/ko/articles/8664678" target="_blank" rel="noopener">도움말 ↗</a>)</td></tr>
</table></div>

<h4>긴 대화와 메모리 · [[PART 03 CH 4|p1c4]]</h4>
<div class="tbl"><table>
<tr><th>상황</th><th>대응</th></tr>
<tr><td>대화가 크게 어긋났거나 같은 업무의 새 과제 시작</td><td>재시작(restart): 새 대화 열기. 프로젝트 지침과 지식 기반은 그대로 이어짐</td></tr>
<tr><td>이어 가야 하지만 대화가 너무 길어짐</td><td>요약 후 이어 가기(summarize): 결정 사항·진행 중 작업·남은 질문을 요약받아 새 대화 첫머리에 붙임</td></tr>
<tr><td>앞으로 모든 대화에 필요한 정보</td><td>영구 저장(persist): 메모리 또는 지식 기반에 저장</td></tr>
<tr><td>기억에 남기면 안 되는 대화</td><td>시크릿 채팅(incognito chat) (<a href="https://support.claude.com/ko/articles/12260368" target="_blank" rel="noopener">도움말 ↗</a>)</td></tr>
<tr><td>흔한 오답</td><td>같은 대화에서 지시 반복, 모델 등급만 올리기</td></tr>
</table></div>

<h3>D4 업무 흐름 설계와 통합</h3>
<h4>단계별 위임 · [[PART 04 CH 4|p4c4]]</h4>
<div class="tbl kv"><table>
<tr><th>분류</th><th>해당 단계</th></tr>
<tr><td>AI 실행(AI-executed)</td><td>되돌릴 수 있고 위험이 낮은 기계적 단계(추출, 규칙 대조). 수치는 코드 실행</td></tr>
<tr><td>사람 검토(human-reviewed)</td><td>Claude가 수행하거나 초안을 만들고, 정해진 사람이 쓰기 전에 검토·결정. 실제 검토자가 정해져 있어야 성립</td></tr>
<tr><td>사람 유지(human-retained)</td><td>승인·거절, 금액 확정, 서명·발송처럼 책임이 걸리거나 되돌릴 수 없는 단계</td></tr>
<tr><td>판단 기준</td><td>되돌릴 수 있는가 · 틀리면 손해가 큰가 · 사람의 판단이나 공감이 필요한가 · 결과에 누가 답하는가</td></tr>
<tr><td>과도한 위임 신호</td><td>열어 보지 않고 승인, 담당자가 근거를 설명하지 못함, 오류를 외부가 먼저 발견, 바쁠 때마다 검토 관문을 건너뜀</td></tr>
<tr><td>[[넘길 신호|p4c3]]</td><td>여러 사람이 매일 의존하는 도구가 되어 커넥터가 없는 사내 시스템 연동, 장애 대응 책임, 보안 검토가 필요해지면 개발 조직에</td></tr>
</table></div>

<h4>반복 업무 흐름의 마찰 신호 · [[PART 04 CH 5|p7c3]]</h4>
<div class="tbl"><table>
<tr><th>신호</th><th>현장 모습</th><th>옮길 곳</th></tr>
<tr><td>반복(Repetition)</td><td>매번 같은 배경 설명이나 참고 자료를 붙여넣음</td><td>지식 기반, 프로젝트 지침</td></tr>
<tr><td>수정(Correction)</td><td>매 결과에서 같은 결함을 손으로 고침</td><td>프로젝트 지침, 스킬</td></tr>
<tr><td>편차(Variance)</td><td>같은 과업인데 사람마다 결과 형식과 품질이 다름</td><td>공유 스킬, 지식 기반</td></tr>
</table></div>
<p>바꾼 설정은 몇 회차 동안 기존 방식과 병행 비교한 뒤 확정하고, 효과는 시간·수정 횟수·일관성으로 측정함</p>

<h4>이해관계자 설명 · [[PART 04 CH 6|p4c5]]</h4>
<div class="tbl kv"><table>
<tr><th>구분</th><th>내용</th></tr>
<tr><td>피할 것</td><td>과장 표현(overclaiming): 사람 확인 단계를 지우거나 측정 근거 없이 능력을 부풀리는 설명. 예: "완전 자동화", "사람만큼 잘함"</td></tr>
<tr><td>청중별 강조점</td><td>임원은 성과, 위험·보안 담당은 통제, 실무 책임자는 세부와 실패 유형. 사람 확인 단계는 모든 청중에게 포함</td></tr>
</table></div>

<h3>D5 설정과 지식 관리</h3>
<h4>설정 위치 · [[PART 05 CH 1|p5c1]]</h4>
<div class="tbl"><table>
<tr><th>담을 것</th><th>위치</th></tr>
<tr><td>항상 지킬 행동 규칙(출처 표시, 어조, 기본 형식)</td><td>프로젝트 지침(Project instructions)</td></tr>
<tr><td>확인할 사실·참고 자료(정책 원문, 브랜드 가이드)</td><td>지식 기반(knowledge base)</td></tr>
<tr><td>순서가 있는 여러 단계의 절차</td><td>스킬</td></tr>
<tr><td>진행 중 결정·선호·관계자</td><td>프로젝트 메모리</td></tr>
<tr><td>매번 같은 곳에서 가져오는 데이터</td><td>커넥터(connectors) · [[CH 2|p5c2]]</td></tr>
</table></div>
<div class="tbl kv"><table>
<tr><th>관리</th><th>내용</th></tr>
<tr><td>짝 연결 원칙(pairing rule)</td><td>규칙과 그 규칙이 쓰는 자료를 함께 설정. 지침 + 지식 기반, 스킬 + 지식 기반</td></tr>
<tr><td>이전 버전 문서</td><td>새 버전을 올리면 이전 버전은 삭제</td></tr>
<tr><td>[[정기 점검|p5c4]]</td><td>활성 프로젝트는 월 1회 정도 현재 업무와 대조</td></tr>
<tr><td>메모리 관리 주기</td><td>검토 → 낡은 항목 수정·삭제 → 큰 변경 전 내보내기 → 필요하면 메모리 재설정(되돌릴 수 없음)</td></tr>
<tr><td>[[품질 저하 진단|p7c2]]</td><td>"예전에는 됐음"이면 설정 노후화(configuration drift)를 먼저 확인. 효과가 확인된 수정은 설정에 옮겨 보존</td></tr>
</table></div>

<h3>D6 책임 있는 사용·데이터 보호·거버넌스</h3>
<h4>사용 사례 판단 · [[PART 06 CH 1|p6c1]]</h4>
<div class="tbl kv"><table>
<tr><th>구분</th><th>내용</th></tr>
<tr><td>네 가지 기준</td><td>되돌릴 수 있는가(Reversibility) · 오류의 결과(Consequence of error) · 사람의 판단·공감이 필요한가(Need for human judgment or empathy) · 책임 소재(Accountability)</td></tr>
<tr><td>세 가지 분류</td><td>적절(Appropriate) / 안전장치 조건부 적절(Appropriate with safeguards) / 부적절(Inappropriate). 어느 분류든 근거를 기록</td></tr>
<tr><td>Anthropic 사용 정책</td><td>조직 정책이 허용해도 Anthropic 사용 정책(Usage Policy)이 금지하는 용도는 부적절 (<a href="https://www.anthropic.com/legal/aup" target="_blank" rel="noopener">사용 정책 원문 ↗</a>)</td></tr>
<tr><td>서드파티 스킬·커넥터</td><td>도구의 신뢰도까지 판단해야 적절성 판단이 끝남. 아래 도입 심사 참고</td></tr>
</table></div>

<h4>데이터 민감도 · [[PART 06 CH 2|p6c2]]</h4>
<div class="tbl"><table>
<tr><th>등급</th><th>예</th><th>처리</th></tr>
<tr><td>초록(Green)</td><td>공개 자료, 익명·집계 데이터, 공유가 승인된 내부 문서</td><td>그대로 사용</td></tr>
<tr><td>노랑(Yellow)</td><td>외부 유출 금지 내부 문서, 이름·연락처, 미발표 정보</td><td>정책 확인 후 사용. 과업에 필요 없는 식별 정보는 가리거나 대체</td></tr>
<tr><td>빨강(Red)</td><td>규제 데이터(건강·금융·공공), 계정 정보·비밀번호, 제3자 기밀 의무 자료</td><td>승인된 경로가 없으면 넣지 않음. 관리자에게 확인</td></tr>
</table></div>
<p>두 등급 사이에서 애매하면 확인될 때까지 더 민감한 쪽으로 취급함. 시크릿 채팅은 대화를 대화 기록과 메모리에서 빼는 설정일 뿐이며, 기본 30일 보관되고 조직의 데이터 보존 정책도 그대로 적용됨. 데이터를 넣어도 되게 만들지 않음</p>

<h4>정책 공백과 교육 공백 · [[PART 06 CH 3|p6c3]]</h4>
<div class="tbl"><table>
<tr><th>구분</th><th>정책 공백(policy gap)</th><th>교육 공백(training gap)</th></tr>
<tr><td>상태</td><td>이 상황을 다루는 조항이 정책에 없음</td><td>조항은 있는데 사람이 모르거나 적용하지 못함</td></tr>
<tr><td>조치</td><td>혼자 해석해 진행하지 않음. 거버넌스 담당에게 문의하고, 답이 올 때까지 보수적인 임시 조치</td><td>안내와 교육. 승인 경로를 가장 쉬운 기본값으로 만들고 점검표에 넣음</td></tr>
<tr><td>틀린 조치</td><td>비슷한 조항을 임의로 넓게 해석해 진행</td><td>정책 문서만 다시 배포하거나 개인 징계</td></tr>
</table></div>

<h4>스킬·커넥터 도입 심사 · [[PART 06 CH 3|p6c3#1]]</h4>
<div class="tbl kv"><table>
<tr><th>확인 항목</th><th>질문</th></tr>
<tr><td>출처(Source)</td><td>누가 만들어 배포했는가. Anthropic 제공·조직 승인 스킬이 위험이 낮은 출발점</td></tr>
<tr><td>접근 범위(Reach)</td><td>실행되는 대화의 접근 권한을 그대로 씀. 그 범위가 작업에 비해 적절한가</td></tr>
<tr><td>적합성(Appropriateness)</td><td>이 작업에 맞는 도구인가, 필요 이상의 기능이 있지 않은가</td></tr>
<tr><td>결과</td><td>모두 통과하면 사용 / 출처 불명·접근 과다면 관리자·보안 담당에게 넘김 / 명백히 과도하면 사용하지 않음. 접근은 최소 권한(least privilege)</td></tr>
</table></div>

<h4>윤리적 영향 · [[PART 06 CH 4|p6c4]]</h4>
<div class="tbl kv"><table>
<tr><th>구분</th><th>내용</th></tr>
<tr><td>점검할 것</td><td>편향(bias), 공정성(fairness), 투명성(transparency)</td></tr>
<tr><td>네 가지 질문</td><td>누가 영향을 받는가 · 무엇이 잘못될 수 있는가 · 공정한 결과는 어떤 모습인가 · 어떤 공개가 필요한가. 추론은 기록으로 남김</td></tr>
</table></div>`
};
