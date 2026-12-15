/* 모의고사 전용 문항: 연습 문제와 겹치지 않음. set 1·2 = 회차 */
window.CCAO_QV = 2;
/* 연습용 상황: 문항의 sc 값이 가리키는 상황. 모의고사 화면 왼쪽에 brief가 나옴.
   공식 가이드에는 상황 목록이 없어서 이 사이트가 만든 연습용 상황임. en·brief는 시험 화면용 영어, ko·briefKo는 해설과 시험 구조 분석용 번역, asks는 시험 구조 분석에 나오는 '묻는 내용' */
window.CCAO_SCEN = {
 "m1s1": {
  "en": "Day-to-day operations at a home electronics retailer",
  "ko": "가전·전자제품 유통사의 일상 업무",
  "brief": "<p>You work at a home electronics and appliance retailer that runs about 60 stores, an online shop, and two warehouses. Teams in finance, purchasing, warehouse operations, customer support, and e-commerce use Claude for everyday work such as reports, summaries, data cleanup, and drafts that go to customers. Much of this work is checked by a colleague or a manager before it is used, and some of it ends up in front of executives, suppliers, or customers.</p><p>Each question in this scenario describes one employee's task at the retailer. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>매장 약 60곳, 온라인몰, 물류창고 두 곳을 운영하는 가전·전자제품 유통사에서 일함. 재무, 구매, 창고 운영, 고객지원, 이커머스 팀이 보고서, 요약, 데이터 정리, 고객에게 나가는 초안 같은 일상 업무에 Claude를 씀. 이 작업의 상당수는 쓰기 전에 동료나 관리자가 확인하고, 일부는 경영진, 공급업체, 고객에게 전달됨.</p><p>이 상황의 문항은 저마다 유통사 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["보고서, 메모, 데이터 정리를 요청할 때 프롬프트에 넣을 맥락과 제약", "요약, 표, 고객 안내문 초안에서 먼저 확인할 부분과 사람이 정해야 할 내용", "대량 반복 작업과 계산에 맞는 모델·기능 선택, 낡은 프로젝트 지침·파일·스킬 고치기", "Claude에게 맡길 단계와 사람이 맡을 단계 구분, 고객 정보가 든 파일을 올리기 전에 할 일"]
 },
 "m1s2": {
  "en": "Customer-facing teams at a business software company",
  "ko": "기업용 소프트웨어 회사의 고객 접점 팀",
  "brief": "<p>You work at a software company that sells an online booking and scheduling product to small businesses and enterprise customers. The company has offices in several cities, including Seoul. Marketing, sales, customer support, product, and legal operations teams use Claude for campaign reports, sales materials, customer communications, and internal reviews. Some of this work happens in shared Claude Projects that several people rely on.</p><p>Each question in this scenario describes one employee's task at the company. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>소상공인과 대기업 고객에게 온라인 예약·일정 관리 제품을 파는 소프트웨어 회사에서 일함. 회사는 서울을 포함한 여러 도시에 사무실이 있음. 마케팅, 영업, 고객지원, 제품, 법무 운영 팀이 캠페인 보고서, 영업 자료, 고객 커뮤니케이션, 내부 검토에 Claude를 씀. 이 작업의 일부는 여러 사람이 함께 쓰는 Claude 프로젝트에서 이뤄짐.</p><p>이 상황의 문항은 저마다 회사 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["여러 단계로 나눈 조사·보고 작업의 순서와 긴 대화에서 생긴 문제의 원인", "마케팅 보고서와 블로그 초안에 섞인 근거 없는 수치, 한쪽으로 치우친 요약의 확인", "프로젝트, 메모리, 스킬, 커넥터 중 반복 절차와 팀 공유에 맞는 설정", "고객 데이터 업로드, 정책에 없는 커넥터 연결, 자동 분류의 공정성 점검"]
 },
 "m1s3": {
  "en": "Client work at a professional services firm",
  "ko": "전문 서비스 회사의 고객사 업무",
  "brief": "<p>You work at a professional services firm of about 300 people. Its practices cover strategy consulting, market research, brand and design work, and engineering services. Most projects are done for outside clients, and some of those clients compete with each other. Consultants, analysts, and designers use Claude for research, analysis, reports, and proposals, and so do the firm's own legal, finance, HR, and marketing staff.</p><p>Each question in this scenario describes one employee's task at the firm. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>직원 약 300명의 전문 서비스 회사에서 일함. 사업 부문은 전략 컨설팅, 시장조사, 브랜드·디자인, 엔지니어링 서비스임. 프로젝트 대부분은 외부 고객사의 일이고, 고객사 중에는 서로 경쟁하는 곳도 있음. 컨설턴트, 분석가, 디자이너가 조사, 분석, 보고서, 제안서에 Claude를 쓰고, 회사 안의 법무, 재무, 인사, 마케팅 담당자도 Claude를 씀.</p><p>이 상황의 문항은 저마다 회사 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["고객사 조사와 여러 날에 걸친 작업에서 앞 단계 결과를 이어 쓰는 방법", "연구 보고서의 출처 확인, 검토자가 없을 때의 제출 판단, 외부 공개용으로 고칠 때 뺄 내용", "반복 보고 업무를 개선하는 순서와 목표를 이룬 뒤의 판단", "경쟁하는 고객사 자료의 분리, 출처를 모르는 스킬의 신뢰 평가, 평가 문서의 편향"]
 },
 "m1s4": {
  "en": "Public services at a city government",
  "ko": "시청의 공공 업무",
  "brief": "<p>You work for a mid-size city government. Its departments include finance, human resources, housing, recreation centers, city-run schools, and adult education programs. Staff use Claude for drafting, summarizing, data analysis, and process design. Many of the outputs affect residents or employees directly, so it matters who reviews a result and who makes the final decision.</p><p>Each question in this scenario describes one employee's task at the city. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>중간 규모 도시의 시청에서 일함. 부서에는 재무, 인사, 주택, 체육센터, 시립 학교, 평생교육 과정이 있음. 직원들은 초안 작성, 요약, 데이터 분석, 절차 설계에 Claude를 씀. 결과물의 상당수가 시민이나 직원에게 직접 영향을 주므로 누가 결과를 검토하고 누가 최종 결정을 하는지가 중요함.</p><p>이 상황의 문항은 저마다 시청 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["간단한 작업과 깊은 추론이 필요한 작업의 구분", "법률 해석이나 합계 오류처럼 사람 검토가 필요한 결과의 판단 기준과 넘기는 방법", "업무 단계를 Claude 실행, 사람 검토, 사람 전담으로 나누고 검토 관문 정하기", "주거, 학생, 건강 정보처럼 사람에게 영향이 큰 분야의 사용 요건과 데이터 처리"]
 },
 "m2s1": {
  "en": "Supply chain and sales at a consumer goods company",
  "ko": "소비재 제조사의 공급망과 영업",
  "brief": "<p>You work at a consumer goods company that makes packaged foods and small kitchen appliances. It sells them through its own stores, its online shop, and retail partners. Teams in procurement, logistics, warehouse operations, product engineering, sales, marketing, finance, and HR use Claude for analysis, summaries, reports, and announcements. Figures from this work often go to directors, the finance committee, or the board.</p><p>Each question in this scenario describes one employee's task at the company. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>포장 식품과 소형 주방 가전을 만드는 소비재 제조사에서 일함. 제품은 직영 매장, 온라인몰, 유통 협력사를 통해 팖. 구매, 물류, 창고 운영, 제품 엔지니어링, 영업, 마케팅, 재무, 인사 팀이 분석, 요약, 보고서, 공지에 Claude를 씀. 이 작업에서 나온 수치는 자주 이사, 재무위원회, 이사회에 올라감.</p><p>이 상황의 문항은 저마다 회사 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["조사와 비교를 요청할 때 원하는 작업과 확인할 수 있는 결과를 지정하는 방법", "재고, 관세, 매출처럼 Claude가 볼 수 없거나 계산이 필요한 수치의 확인", "아티팩트, 커넥터, 웹 검색, 연구 기능 중 업무에 맞는 기능 선택", "인사와 재무처럼 책임이 따르는 단계의 사람 검토, 기밀 분석을 할 대화의 선택"]
 },
 "m2s2": {
  "en": "Support functions at a hospital network",
  "ko": "병원 네트워크의 지원 부서",
  "brief": "<p>You work at a hospital network that runs several hospitals and clinics and its own regional health plan. Staff in communications, HR and recruiting, IT support, facilities, finance, compliance, and legal operations use Claude for drafts, summaries, reports, and internal guides. Much of this work touches employees, job candidates, or patients, so it matters what data goes into Claude and who checks the output before it is used.</p><p>Each question in this scenario describes one employee's task at the network. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>병원과 의원 여러 곳, 그리고 지역 건강보험 부문을 운영하는 병원 네트워크에서 일함. 커뮤니케이션, 인사·채용, IT 지원, 시설, 재무, 준법, 법무 운영 담당자가 초안, 요약, 보고서, 내부 안내서에 Claude를 씀. 이 작업의 상당수가 직원, 지원자, 환자와 관련되므로 어떤 데이터를 Claude에 넣는지와 쓰기 전에 누가 결과를 확인하는지가 중요함.</p><p>이 상황의 문항은 저마다 네트워크 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["결과물의 위험도에 맞춘 검토 깊이와 반복 수정을 멈출 시점", "분류와 요약 작업에 맞는 모델과 노력 수준, 대화 초반에 잘못 잡힌 맥락을 고치는 방법", "프로젝트 지침, 지식 파일, 스킬, 커넥터 권한의 관리", "환자와 지원자에게 영향을 주는 사용의 적절성, 시크릿 채팅의 범위, 채용 요약의 편향 점검"]
 },
 "m2s3": {
  "en": "Product and customer teams at a consumer subscription company",
  "ko": "소비자 구독 서비스 회사의 제품·고객 팀",
  "brief": "<p>You work at a consumer technology company with two subscription products: a fitness tracker with a companion app, and a meal-kit delivery app. The company also sells group plans to enterprise accounts. Product, marketing, sales operations, customer support, customer success, finance, and legal operations teams use Claude for reports, customer messages, plans, and market research.</p><p>Each question in this scenario describes one employee's task at the company. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>구독 제품 두 가지를 운영하는 소비자 기술 회사에서 일함. 하나는 전용 앱이 딸린 피트니스 트래커이고 다른 하나는 밀키트 배송 앱임. 회사는 기업 고객에게 단체 요금제도 팖. 제품, 마케팅, 영업 운영, 고객지원, 고객 성공, 재무, 법무 운영 팀이 보고서, 고객 메시지, 계획, 시장 조사에 Claude를 씀.</p><p>이 상황의 문항은 저마다 회사 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["연결되지 않은 데이터와 최신 가격처럼 Claude가 모르는 정보를 다루는 방법", "한 번에 하나씩 바꾸는 원인 진단, 대화와 프로젝트 설정의 정리", "고객에게 나가는 메일과 뉴스레터의 검토 관문, 읽는 사람에 맞춘 형식", "협력사 기밀과 고객 통화 기록처럼 정책 확인이 필요한 자료"]
 },
 "m2s4": {
  "en": "Project work at a public policy research institute",
  "ko": "공공 정책 연구원의 프로젝트 업무",
  "brief": "<p>You work at a public policy research institute. Its teams carry out policy studies, advise public-sector and business clients, and run a small-business grant program on behalf of a city. The institute also applies for foundation grants to fund its own research. Researchers, consultants, and program staff use Claude to summarize sources, analyze data, and draft reports and briefings, and many of these outputs are published or presented to clients, boards, and residents.</p><p>Each question in this scenario describes one employee's task at the institute. Answer each question on its own. Details given in one question do not carry over to the next.</p>",
  "briefKo": "<p>공공 정책 연구원에서 일함. 연구원의 팀들은 정책 연구를 하고, 공공 기관과 기업 고객에게 자문하고, 시를 대신해 소상공인 지원금 사업을 운영함. 연구원은 자체 연구비를 마련하려고 재단 지원금도 신청함. 연구원, 컨설턴트, 사업 담당자가 자료 요약, 데이터 분석, 보고서와 브리핑 초안 작성에 Claude를 쓰고, 결과물의 상당수는 공개되거나 고객, 이사회, 주민에게 발표됨.</p><p>이 상황의 문항은 저마다 연구원 직원 한 명의 업무를 다룸. 문항마다 따로 답할 것. 한 문항에 나온 조건은 다음 문항에 이어지지 않음.</p>",
  "asks": ["모호한 요청과 역할 지정만으로는 부족한 프롬프트를 고치는 방법", "팀의 검토 기준, 여러 번 물었을 때 답이 갈리는 부분, 글로 한 계산의 확인", "여러 프로젝트에 복사된 절차와 개인 메시지에 있던 규칙을 공유 설정으로 옮기기", "지원금 심사 요약의 검토 관문, 공개 문서의 AI 사용 고지"]
 }
};
window.CCAO_MOCK = [
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "1.1",
  "lvl": "기초",
  "q": "Rafael, a paralegal on the firm's legal operations team, uploads a vendor's draft nondisclosure agreement along with the firm's standard NDA template and types, \"Review this NDA.\" Claude returns a general explanation of what each clause means. What the in-house lawyer actually wants before tomorrow's call is a list of every clause where the vendor's draft departs from the firm's template. What is the BEST revision to the prompt?",
  "ko": "법무 운영팀의 패러리걸 라파엘이 거래처가 보낸 비밀유지계약서(NDA) 초안과 회사의 표준 NDA 양식을 함께 올리고 \"이 NDA 검토해 줘\"라고 입력함. Claude는 조항마다 무슨 뜻인지 일반적으로 설명함. 사내 변호사가 내일 통화 전에 실제로 원하는 것은 거래처 초안이 회사 양식과 달라진 조항 전체의 목록임. 프롬프트를 가장 잘 고친 것은 무엇인가?",
  "opts": [
   {
    "t": "Name the task as finding every clause where the draft departs from the template, listing each difference.",
    "ko": "작업을 \"초안이 회사 양식과 달라진 조항을 모두 찾아 차이를 하나씩 적기\"로 분명히 정하기",
    "ok": true
   },
   {
    "t": "Name the task as explaining every clause in the draft in plainer language, listing each meaning.",
    "ko": "작업을 \"초안의 조항을 모두 더 쉬운 말로 설명해 뜻을 하나씩 적기\"로 분명히 정하기"
   },
   {
    "t": "Name the role as a senior contracts lawyer reviewing every clause in the draft, listing each concern.",
    "ko": "역할을 \"초안의 조항을 모두 검토해 우려 사항을 하나씩 적는 선임 계약 변호사\"로 분명히 정하기"
   },
   {
    "t": "Keep the request exactly as written and add that the review must be thorough, careful, and highly professional.",
    "ko": "요청은 그대로 두고, 검토를 꼼꼼하고 신중하며 전문적으로 해 달라는 말을 덧붙이기"
   }
  ],
  "explain": {
   "good": "\"검토해 줘\"는 요약할지, 설명할지, 비교할지 정하지 않은 모호한 동사라서 Claude가 조항 설명을 골랐음. 변호사에게 필요한 일은 초안과 양식을 비교해 달라진 조항을 찾는 것이므로, 그 행동을 작업으로 분명히 적어야 함.",
   "wrongs": [
    "<b>B:</b> 작업은 분명해졌지만 고른 행동이 <b>조항 설명</b>임. 지금 받은 결과와 같은 종류라 양식과의 차이는 여전히 나오지 않음.",
    "<b>C:</b> 분명히 정한 것이 <b>역할</b>임. 역할로는 양식과 비교하라는 행동이 정해지지 않아 일반적인 우려 목록이 나올 수 있음.",
    "<b>D:</b> \"꼼꼼하고 전문적으로\"는 어느 요소도 구체화하지 않는 문구라 Claude가 무엇을 바꿀지 추측해야 함."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "받은 결과와 원하는 결과의 차이가 정보 부족에서 왔는지, 할 일이 정해지지 않아서 생겼는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "1.1",
  "lvl": "실전",
  "q": "Hyun-woo, a finance analyst at a retail chain, asked Claude to draft a memo explaining last quarter's cost variance. The first draft was generic, so he added one line: \"Write this as an experienced CFO would.\" The second draft sounds more senior but is still generic. The memo goes to the board's audit committee, which last quarter asked why logistics costs rose, and the variance figures are in a spreadsheet he has not shared. What should he do next?",
  "ko": "유통 체인의 재무 분석가 현우가 지난 분기 비용 차이를 설명하는 메모 초안을 Claude에게 요청함. 첫 초안이 일반적이어서 \"경험 많은 최고재무책임자(CFO)처럼 써 줘\"라는 한 줄을 더함. 두 번째 초안은 말투가 더 노련해졌지만 여전히 일반적임. 메모는 이사회 감사위원회에 올라가는데, 위원회는 지난 분기에 물류비가 왜 올랐는지 물었음. 비용 차이 수치는 현우가 아직 공유하지 않은 스프레드시트에 있음. 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Add who the readers are, what question they raised about logistics, and the variance spreadsheet as the source.",
    "ko": "독자가 누구인지, 그들이 물었던 물류비 질문, 근거가 될 비용 차이 스프레드시트를 추가하기",
    "ok": true
   },
   {
    "t": "Add more seniority to the CFO role, such as decades of board experience and a long record of audit work.",
    "ko": "수십 년의 이사회 경험과 오랜 감사 업무 이력처럼 CFO 역할을 더 노련하게 보강하기"
   },
   {
    "t": "Add an instruction for Claude to work out who the readers are, what question they raised, and the variance figures on its own.",
    "ko": "독자가 누구인지, 그들이 무엇을 물었는지, 비용 차이 수치를 Claude가 스스로 알아내라는 지시를 추가하기"
   },
   {
    "t": "Add who the readers are and what question they raised about logistics, and switch to a stronger model without sharing the spreadsheet.",
    "ko": "독자가 누구인지와 그들이 물었던 물류비 질문은 추가하되, 스프레드시트는 공유하지 않고 더 강한 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "역할 문장으로 말투는 바뀌었지만 결과가 여전히 일반적인 것은 역할이 맥락을 대신하지 못하기 때문임. 감사위원회라는 독자, 위원회가 물었던 물류비 질문, 실제 비용 차이 수치는 현우만 가진 정보라 프롬프트에 직접 넣어야 함.",
   "wrongs": [
    "<b>B:</b> 보강하는 요소가 다시 <b>역할</b>임. 역할을 더 노련하게 만들어도 독자, 질문, 수치는 여전히 빠져 있음.",
    "<b>C:</b> 독자, 질문, 수치를 채우는 주체가 <b>Claude</b>임. 위원회가 물류비를 물었다는 사실과 실제 수치는 Claude가 알 수 없음.",
    "<b>D:</b> 독자와 질문은 채웠지만 <b>비용 차이 수치를 공유하지 않음</b>. 모델을 바꿔도 없는 수치는 생기지 않아 그럴듯한 숫자가 지어질 수 있음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "역할 문장을 더한 뒤 무엇이 바뀌었고 무엇이 그대로인지 구분할 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "1.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Priscilla, an operations coordinator in purchasing, attaches a supplier spreadsheet of about 1,800 rows and asks Claude to \"clean up the duplicates.\" Many suppliers appear under slightly different names. The cleaned list will be imported into a new purchasing system next month, and the finance team still needs the original names to match old invoices. Some name pairs could be the same company or two different ones. Which TWO constraints would MOST make the result usable? (Select TWO.)",
  "ko": "구매팀 운영 코디네이터 프리실라가 약 1,800행의 공급업체 스프레드시트를 첨부하고 \"중복 정리해 줘\"라고 요청함. 같은 업체가 조금씩 다른 이름으로 들어간 경우가 많음. 정리한 목록은 다음 달 새 구매 시스템으로 옮길 예정이고, 재무팀은 옛 송장과 맞춰 보려면 원래 이름이 계속 필요함. 어떤 이름 쌍은 같은 회사인지 다른 회사인지 애매함. 결과를 쓸 수 있게 만드는 제약으로 가장 알맞은 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Leave the original name column unchanged and add a new column with one standard name for each supplier.",
    "ko": "원래 이름 열은 그대로 두고, 업체마다 표준 이름 하나를 담은 새 열을 추가하게 하기",
    "ok": true
   },
   {
    "t": "Leave pairs that may or may not be the same company unmerged, and list them separately for review.",
    "ko": "같은 회사인지 애매한 쌍은 합치지 말고 검토용으로 따로 표시하게 하기",
    "ok": true
   },
   {
    "t": "Replace the original name column with one standard name for each supplier, so the import file stays simple.",
    "ko": "가져올 파일이 단순하도록 원래 이름 열을 업체별 표준 이름 하나로 바꾸게 하기"
   },
   {
    "t": "Merge pairs that may or may not be the same company whenever the names look alike, and list them separately.",
    "ko": "같은 회사인지 애매한 쌍도 이름이 비슷하면 합치고, 합친 쌍을 따로 표시하게 하기"
   },
   {
    "t": "Describe the cleanup in a short written summary instead of returning a file, so the result is quick to read.",
    "ko": "결과를 빨리 읽을 수 있도록 파일 대신 짧은 글 요약으로 정리 내용을 설명하게 하기"
   }
  ],
  "explain": {
   "good": "데이터 작업에서 결과를 바로 쓸 수 있는지는 제약이 결정함. 재무팀이 원래 이름을 계속 써야 하므로 원본 열은 보존하고 표준 이름 열을 새로 더해야 함. 같은 회사인지 애매한 쌍은 잘못 합치면 되돌리기 어려우므로 합치지 말고 사람이 볼 수 있게 따로 표시해야 함.",
   "wrongs": [
    "<b>C:</b> 원래 이름 열을 <b>표준 이름으로 덮어씀</b>. 재무팀이 옛 송장과 맞춰 볼 원래 이름이 사라짐.",
    "<b>D:</b> 애매한 쌍을 <b>이름이 비슷하면 합침</b>. 표시를 남겨도 다른 두 회사가 이미 하나로 합쳐진 채 시스템에 들어갈 수 있음.",
    "<b>E:</b> 다음 달 시스템으로 옮길 목록이 필요한데 파일 대신 글 요약을 받으면 정리된 목록을 쓸 수 없음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "정리 결과를 누가 어떤 용도로 쓰는지, 애매한 경우를 누가 판단해야 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "1.2",
  "lvl": "실전",
  "q": "Gabriel, an office manager, is choosing a cleaning contractor from four quotes with Claude in one conversation. In step one, Claude proposed a weighted criteria table from the building's requirements document. Gabriel reviewed it and decided to drop the \"eco-certified products\" criterion and to double the weight of \"after-hours availability,\" but he has not typed these changes anywhere. He now wants the four quotes scored. What should his next prompt include?",
  "ko": "사무실 관리자 가브리엘이 한 대화에서 Claude와 함께 견적 네 건 중 청소 업체를 고르고 있음. 1단계에서 Claude는 건물 요구 사항 문서를 근거로 가중치가 붙은 기준표를 제안함. 가브리엘은 기준표를 검토하고 '친환경 인증 제품' 기준을 빼고 '업무 시간 외 가능 여부'의 가중치를 두 배로 올리기로 정했지만, 이 변경을 아직 어디에도 입력하지 않음. 이제 견적 네 건의 점수를 받으려 함. 다음 프롬프트에 넣어야 할 내용은 무엇인가?",
  "opts": [
   {
    "t": "State the two changes to the criteria table, then ask Claude to score the four quotes using the revised table.",
    "ko": "기준표의 두 가지 변경 사항을 적은 뒤, 고친 기준표로 견적 네 건의 점수를 매기게 하기",
    "ok": true
   },
   {
    "t": "Refer to the criteria table by name, then ask Claude to score the four quotes using that table exactly as it stands.",
    "ko": "기준표를 이름으로 지칭한 뒤, 지금 그대로의 기준표로 견적 네 건의 점수를 매기게 하기"
   },
   {
    "t": "State that the criteria table needs changes, then ask Claude to decide the changes and score the four quotes.",
    "ko": "기준표를 고쳐야 한다고만 적은 뒤, 변경 내용은 Claude가 정하고 견적 네 건의 점수도 매기게 하기"
   },
   {
    "t": "Ask Claude to score the four quotes and recommend one contractor in the same reply to save a round.",
    "ko": "한 라운드를 아끼도록 견적 네 건의 점수와 업체 추천을 한 답변에 받기"
   }
  ],
  "explain": {
   "good": "Claude는 담당자가 머릿속으로 바꾼 내용을 알 수 없음. 사람이 중간 결과를 고쳤다면 그 수정 내용을 다음 요청에 적고, 고친 결과를 근거로 다음 단계를 요청해야 점수가 확정된 기준을 따름.",
   "wrongs": [
    "<b>B:</b> 기준표를 이름으로 지칭한 것은 맞지만 <b>지금 그대로의 기준표</b>를 씀. 가브리엘이 정한 두 변경이 빠진 채 점수가 매겨짐.",
    "<b>C:</b> 변경 내용을 정하는 주체가 <b>Claude</b>임. 가브리엘이 이미 정한 변경과 다른 기준이 쓰일 수 있음.",
    "<b>D:</b> 점수를 확인하기 전에 추천까지 받으면 점수를 검토할 지점이 사라지고, 기준표 변경도 여전히 반영되지 않음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "가브리엘이 검토한 뒤 정한 내용을 Claude가 알 수 있는 상태인지 생각할 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "1.2",
  "lvl": "기초",
  "q": "Noor, an HR generalist, wants Claude to tighten one paragraph in an internal announcement about the new parking policy. The paragraph is accurate but wordy. A colleague suggests breaking the job into four staged prompts: first list the paragraph's ideas, then rank them, then draft an outline, and finally rewrite the paragraph. Noor needs the paragraph back within a few minutes. What is the MOST appropriate approach?",
  "ko": "인사 담당자 누르는 새 주차 정책 사내 공지의 문단 하나를 Claude로 간결하게 다듬고 싶음. 문단 내용은 정확하지만 장황함. 동료는 이 일을 네 단계 프롬프트로 나누자고 제안함. 문단의 생각을 나열하고, 순위를 매기고, 개요를 쓰고, 마지막에 문단을 다시 쓰는 순서임. 누르는 몇 분 안에 문단을 받아야 함. 가장 적절한 방법은 무엇인가?",
  "opts": [
   {
    "t": "Send one request that asks Claude to tighten the paragraph to a set length while keeping every fact unchanged.",
    "ko": "모든 사실은 그대로 두고 정한 길이로 문단을 다듬어 달라는 요청 하나를 보내기",
    "ok": true
   },
   {
    "t": "Send four staged requests that ask Claude to list, rank, outline, and then tighten the paragraph to a set length.",
    "ko": "나열, 순위, 개요, 다듬기 순서로 요청을 네 번 나눠 보내고 마지막에 정한 길이로 다듬게 하기"
   },
   {
    "t": "Send one request that asks Claude to tighten the paragraph to a set length and to rewrite any facts it finds unclear.",
    "ko": "정한 길이로 문단을 다듬되, 불분명해 보이는 사실은 Claude가 고쳐 쓰게 하는 요청 하나를 보내기"
   },
   {
    "t": "Send two staged requests: one asking Claude to judge whether the paragraph needs work, then one to tighten it.",
    "ko": "문단을 고칠 필요가 있는지 Claude에게 먼저 판단받고, 그다음에 다듬어 달라고 두 번 나눠 요청하기"
   }
  ],
  "explain": {
   "good": "문단 하나를 다듬는 일은 단계가 하나뿐이라 나눌 이유가 없음. 내용은 정확하고 장황한 것만 문제이므로 길이 제약과 사실을 바꾸지 말라는 제약을 담아 한 번에 요청하면 됨.",
   "wrongs": [
    "<b>B:</b> 요청을 <b>네 단계</b>로 나눔. 중간에 확인할 결과가 없는 짧은 작업이라 시간만 늘어남.",
    "<b>C:</b> 요청은 하나지만 <b>사실을 Claude가 고쳐 쓰게</b> 함. 이미 정확한 내용이 바뀔 수 있음.",
    "<b>D:</b> 고칠 필요는 장황하다는 사실로 이미 정해졌음. 판단 단계를 따로 두면 확인할 것 없는 단계가 하나 더 생김."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "이 작업에 중간 결과를 확인하고 넘어가야 할 단계가 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "1.2",
  "lvl": "실전",
  "q": "Olivia, a research analyst, is running a four-week member survey study for a trade association client with Claude. Week one produced a coding scheme she approved; week two will code the open-ended answers, week three will compare regions, and week four will draft the report. She plans to open a new chat each week. Last week she noticed that a new chat could not see the coding scheme approved in an earlier chat. What is the BEST way to set up the remaining weeks?",
  "ko": "리서치 분석가 올리비아가 고객사인 업종 협회의 회원 설문 연구를 Claude와 4주 동안 진행함. 1주차에 올리비아가 승인한 응답 분류 체계를 만들었고, 2주차에는 서술형 답변을 분류하고, 3주차에는 지역을 비교하고, 4주차에는 보고서 초안을 쓸 예정임. 주마다 새 채팅을 열 계획임. 지난주에는 새 채팅이 이전 채팅에서 승인한 분류 체계를 보지 못한다는 것을 알게 됨. 남은 주차를 진행하는 가장 좋은 방법은 무엇인가?",
  "opts": [
   {
    "t": "Run the study in a Project, add the approved coding scheme to its knowledge, and start each week in a new chat there.",
    "ko": "연구를 프로젝트에서 진행하고, 승인한 분류 체계를 지식 기반에 올린 뒤, 주마다 그 안에서 새 채팅을 시작하기",
    "ok": true
   },
   {
    "t": "Run the study in a Project, keep the approved coding scheme in the first chat, and start each week in a new chat there.",
    "ko": "연구를 프로젝트에서 진행하되, 승인한 분류 체계는 첫 채팅에 두고, 주마다 그 안에서 새 채팅을 시작하기"
   },
   {
    "t": "Run the study in a Project, add the approved coding scheme to its knowledge, and continue all four weeks in one chat there.",
    "ko": "연구를 프로젝트에서 진행하고, 승인한 분류 체계를 지식 기반에 올린 뒤, 4주 내내 그 안의 채팅 하나로 이어 가기"
   },
   {
    "t": "Keep starting each week in a separate chat outside any Project and ask Claude to recall the scheme from earlier chats.",
    "ko": "프로젝트 밖에서 주마다 별도 채팅을 열고, 분류 체계는 Claude가 이전 채팅에서 기억해 내게 하기"
   }
  ],
  "explain": {
   "good": "단계가 여러 주에 걸치면 프로젝트에서 진행함. 프로젝트 지식 기반은 모든 대화에 적용되지만 대화끼리 내용은 자동으로 공유되지 않으므로, 확인을 마친 분류 체계를 지식 기반에 올려야 새 채팅에서도 같은 기준을 씀. 주마다 새 채팅을 열면 대화가 지나치게 길어지는 것도 막음.",
   "wrongs": [
    "<b>B:</b> 분류 체계를 두는 곳이 <b>첫 채팅</b>임. 대화끼리 내용은 공유되지 않아 새 채팅에서는 여전히 볼 수 없음.",
    "<b>C:</b> 지식 기반은 맞지만 4주를 <b>채팅 하나</b>로 이어 감. 대화가 길어지면 초반 지시가 약해질 수 있음.",
    "<b>D:</b> 프로젝트 밖의 별도 채팅은 서로의 내용을 볼 수 없어 지난주와 같은 문제가 반복됨."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "새 채팅이 무엇을 볼 수 있고 무엇을 볼 수 없는지, 4주라는 기간과 함께 생각할 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "1.2",
  "lvl": "실전",
  "q": "Chloe, a PR manager, split a request into two stages. In stage one, Claude researched three competitors' product launches from the past six months and returned findings, each with a source link and publication date, and marked two items \"could not confirm.\" Stage two will be the market-background paragraph of a press release for trade journalists. The release goes out next Tuesday. What should Chloe do next?",
  "ko": "홍보 매니저 클로이가 요청을 두 단계로 나눔. 1단계에서 Claude는 최근 6개월간 경쟁사 세 곳의 신제품 출시를 조사해, 항목마다 출처 링크와 발행일을 붙인 결과를 돌려주고 두 항목에는 \"확인 불가\"를 표시함. 2단계는 업계 기자를 위한 보도자료의 시장 배경 문단임. 보도자료는 다음 주 화요일에 나감. 클로이가 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Open the links herself to confirm each finding, then ask for the paragraph using only the confirmed findings.",
    "ko": "클로이가 직접 링크를 열어 항목마다 내용을 확인한 뒤, 확인된 결과만 근거로 문단을 요청하기",
    "ok": true
   },
   {
    "t": "Ask Claude to open the links to confirm each finding, then ask for the paragraph using only the confirmed findings.",
    "ko": "Claude에게 링크를 열어 항목마다 확인하게 한 뒤, 확인된 결과만 근거로 문단을 요청하기"
   },
   {
    "t": "Ask for the paragraph using all findings, including the two unconfirmed items, then open the links once the draft is approved.",
    "ko": "확인 불가 두 항목을 포함한 모든 결과로 문단을 먼저 요청하고, 초안이 승인되면 그때 링크를 열어 보기"
   },
   {
    "t": "Ask for the paragraph using all findings, since each one already carries a source link and a publication date.",
    "ko": "항목마다 출처 링크와 발행일이 이미 붙어 있으니 모든 결과를 근거로 문단을 요청하기"
   }
  ],
  "explain": {
   "good": "조사와 초안 작성이 섞인 요청은 단계를 나누고, 조사 결과는 담당자가 출처를 열어 확인한 뒤 다음 단계로 넘김. 인용이 붙어 있어도 링크 내용이 실제로 맞는지 확인하는 일은 사람의 몫임. 확인된 결과만 근거로 쓰게 하면 \"확인 불가\" 항목이 보도자료에 들어가지 않음.",
   "wrongs": [
    "<b>B:</b> 링크를 확인하는 주체가 <b>Claude 자신</b>임. 결과를 만든 쪽이 다시 확인하는 것은 독립된 확인이 되지 않음.",
    "<b>C:</b> 확인 시점이 <b>초안 승인 뒤</b>이고 확인 불가 항목까지 근거로 씀. 틀린 내용이 이미 승인된 문단에 들어간 뒤에야 발견됨.",
    "<b>D:</b> 링크와 날짜가 붙어 있다는 것만으로 내용이 맞다는 보장은 없음. 확인 불가 항목도 그대로 쓰게 됨."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "1단계 결과를 2단계 근거로 쓰기 전에 누가 무엇을 확인해야 하는지 생각할 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "1.3",
  "lvl": "실전",
  "q": "Every month, Malik, an investor relations associate, uses the company's Claude Project to draft an investor update. The drafts were accurate through last month. This month's draft describes two product lines that were discontinued six weeks ago and omits the new one. Malik started a fresh chat in the Project and got the same result. The Project's knowledge base still holds last year's product catalog. What is the MOST appropriate next step?",
  "ko": "투자자 관계 담당자 말리크는 매달 회사의 Claude 프로젝트에서 투자자 업데이트 초안을 만듦. 지난달까지는 초안이 정확했음. 이번 달 초안은 6주 전에 단종된 제품군 두 개를 설명하고 새 제품군은 빠뜨림. 말리크가 프로젝트에서 새 채팅을 열어 다시 요청해도 결과는 같았음. 프로젝트 지식 기반에는 작년 제품 카탈로그가 아직 남아 있음. 가장 적절한 다음 조치는 무엇인가?",
  "opts": [
   {
    "t": "Upload the current product catalog to the Project's knowledge base and delete last year's catalog from it.",
    "ko": "현재 제품 카탈로그를 프로젝트 지식 기반에 올리고 작년 카탈로그는 지우기",
    "ok": true
   },
   {
    "t": "Upload the current product catalog to the Project's knowledge base and keep last year's catalog next to it.",
    "ko": "현재 제품 카탈로그를 프로젝트 지식 기반에 올리고 작년 카탈로그는 그대로 남겨 두기"
   },
   {
    "t": "Paste the current product lines into each monthly request and keep last year's catalog in the knowledge base.",
    "ko": "매달 요청할 때마다 현재 제품군을 붙여 넣고 작년 카탈로그는 지식 기반에 그대로 두기"
   },
   {
    "t": "Keep the knowledge base as it is and switch the Project to a more capable model with a higher effort level.",
    "ko": "지식 기반은 그대로 두고 프로젝트를 더 역량 높은 모델과 더 높은 노력 수준으로 바꾸기"
   }
  ],
  "explain": {
   "good": "지난달까지 잘 되던 결과가 오류 표시 없이 어긋나고 새 채팅에서도 같다면 낡은 설정을 의심함. 작년 카탈로그가 지식 기반에 남아 단종 제품을 근거로 쓰고 있으므로, 현재 카탈로그를 올리고 이전 문서는 지워야 함.",
   "wrongs": [
    "<b>B:</b> 새 카탈로그는 올리지만 <b>작년 카탈로그를 남겨 둠</b>. 두 문서가 함께 있으면 단종 제품이 계속 인용될 수 있음.",
    "<b>C:</b> 고치는 층이 <b>매달의 요청</b>임. 사람이 매번 같은 손질을 해야 하고, 낡은 문서도 그대로 남음.",
    "<b>D:</b> 모델과 노력 수준은 추론의 깊이를 바꿀 뿐 지식 기반의 낡은 자료를 고치지 못함."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "새 채팅에서도 같은 결과가 나왔다는 사실이 어느 원인을 빼 주는지 생각할 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "1.3",
  "lvl": "기초",
  "q": "Tariq, an operations lead, is polishing a one-page internal memo about a new shift-swap process with Claude. Rounds one and two added the missing approval steps and fixed the format, and each brought a big improvement. Rounds three and four, which asked for \"smoother wording,\" changed only a few words each. Two sentences still feel slightly stiff to him, and the memo is for his own team only. What should he do next?",
  "ko": "운영 리드 타리크가 새 근무 교대 절차를 알리는 한 장짜리 사내 메모를 Claude와 다듬고 있음. 1, 2라운드에서는 빠진 승인 단계를 넣고 형식을 고쳐 크게 나아졌음. \"더 매끄럽게\"를 요청한 3, 4라운드에서는 매번 단어 몇 개만 바뀜. 두 문장이 여전히 조금 딱딱하게 느껴지고, 메모는 타리크의 팀만 읽음. 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Stop prompting and edit the two stiff sentences himself, since the last two rounds changed only a few words.",
    "ko": "최근 두 라운드에서 단어 몇 개만 바뀌었으니 프롬프트 수정을 멈추고 딱딱한 두 문장은 직접 고치기",
    "ok": true
   },
   {
    "t": "Keep prompting on the two stiff sentences, since the last two rounds still changed a few words each time.",
    "ko": "최근 두 라운드에서도 단어가 조금씩 바뀌었으니 딱딱한 두 문장에 대한 프롬프트 수정을 이어 가기"
   },
   {
    "t": "Stop prompting in this chat and rewrite the whole request in a new chat, since the last two rounds changed only a few words.",
    "ko": "최근 두 라운드에서 단어 몇 개만 바뀌었으니 이 채팅을 멈추고 새 채팅에서 요청 전체를 다시 쓰기"
   },
   {
    "t": "Run the round-four prompt several more times and keep whichever version of the two sentences reads best.",
    "ko": "4라운드 프롬프트를 몇 번 더 실행해 두 문장이 가장 잘 읽히는 버전을 고르기"
   }
  ],
  "explain": {
   "good": "개선이 큰 라운드는 빠진 요소를 채운 1, 2라운드였고, 표현만 다듬은 3, 4라운드부터 변화가 작아졌음. 반복이 수렴했으므로 남은 두 문장은 직접 고치는 편이 더 빠름. 팀 안에서만 읽는 메모라 전문가 검토가 필요할 만큼 위험이 크지도 않음.",
   "wrongs": [
    "<b>B:</b> 같은 사실(단어 몇 개만 바뀜)을 보고 <b>반복을 이어 가는</b> 쪽을 고름. 수렴한 뒤의 라운드는 시간 대비 개선이 거의 없음.",
    "<b>C:</b> 멈추는 것은 맞지만 다음 행동이 <b>새 채팅에서 전체 재작성</b>임. 잘 된 메모를 처음부터 다시 만들게 되고 결과가 더 나빠질 수도 있음.",
    "<b>D:</b> 같은 프롬프트를 여러 번 돌려도 표현만 조금씩 달라져 직접 고치는 것보다 시간이 더 듦."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "라운드마다 개선 폭이 어떻게 변했는지, 남은 부분의 크기가 얼마인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "1.3",
  "lvl": "기초",
  "q": "Ines, a warehouse operations manager, asks Claude for the first time to turn her shift notes into a handover summary for the next shift lead. The result is vague and misses the open safety issues she cares about. One colleague says, \"Just switch to Opus,\" and another says Claude cannot handle operations work. She used a new chat outside any Project and has not changed anything yet. What should she do FIRST?",
  "ko": "물류창고 운영 매니저 이네스가 처음으로 근무 메모를 다음 교대 책임자용 인수인계 요약으로 바꿔 달라고 Claude에게 요청함. 결과는 모호하고, 이네스가 중요하게 여기는 미해결 안전 문제도 빠짐. 한 동료는 \"그냥 Opus로 바꿔\"라고 하고, 다른 동료는 Claude가 운영 업무를 못 한다고 말함. 이네스는 프로젝트 밖의 새 채팅을 썼고 아직 아무것도 바꾸지 않음. 가장 먼저 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Compare her prompt against the five prompt elements first, and fix whichever is missing before changing anything else.",
    "ko": "프롬프트를 다섯 요소와 먼저 대조하고, 다른 것을 바꾸기 전에 빠진 요소부터 채우기",
    "ok": true
   },
   {
    "t": "Switch to Opus first, then compare her prompt against the five prompt elements and fix whichever is missing.",
    "ko": "먼저 Opus로 바꾼 뒤, 프롬프트를 다섯 요소와 대조해 빠진 요소를 채우기"
   },
   {
    "t": "Compare her prompt against the five prompt elements first, and switch to Opus at the same time as fixing whichever is missing.",
    "ko": "프롬프트를 다섯 요소와 먼저 대조하고, 빠진 요소를 채우면서 Opus로도 함께 바꾸기"
   },
   {
    "t": "Accept that handover summaries are not a good fit for Claude and keep writing them by hand as before.",
    "ko": "인수인계 요약은 Claude에 맞지 않는 일로 받아들이고 예전처럼 손으로 쓰기"
   }
  ],
  "explain": {
   "good": "원인을 아직 모를 때는 확인 비용이 낮은 원인부터 봄. 새 채팅의 첫 응답부터 모호하고 핵심 조건(미해결 안전 문제)을 놓쳤으므로 명세 부족일 가능성이 가장 큼. 다섯 요소와 대조해 빠진 것을 채우고 다른 것은 그대로 두어야 무엇이 효과였는지 알 수 있음.",
   "wrongs": [
    "<b>B:</b> 순서가 거꾸로임. <b>모델부터</b> 바꾸면 요청 부족이 원인일 때 비용만 늘고, 이후 개선이 무엇 덕분인지도 알 수 없음.",
    "<b>C:</b> 요소 점검은 먼저 했지만 <b>모델도 함께</b> 바꿈. 여러 가지를 동시에 바꾸면 무엇이 문제를 고쳤는지 알 수 없음.",
    "<b>D:</b> 진단 순서의 마지막 판정을 맨 앞에 둔 것임. 첫 시도 한 번으로 일이 맞지 않는다고 볼 근거가 없음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "증상이 나타난 시점과 아직 아무것도 바꾸지 않았다는 점을 보고 확인 비용이 가장 낮은 점검을 찾을 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "1.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Sofia, a digital marketing analyst, has spent two days in one chat building a weekly campaign report, uploading six channel exports along the way. Two problems have appeared. From early on, the totals and week-over-week growth rates have been slightly off when she checks them against the exports. In the last few hours, Claude has also stopped following the table layout and naming rules she set at the start. Which TWO actions address the causes? (Select TWO.)",
  "ko": "디지털 마케팅 분석가 소피아가 이틀 동안 한 채팅에서 주간 캠페인 보고서를 만들면서 채널별 데이터 파일 여섯 개를 올림. 문제가 두 가지 생김. 초반부터 합계와 전주 대비 증감률이 원본 파일과 대조하면 조금씩 틀렸음. 또 최근 몇 시간 동안 Claude가 처음에 정한 표 구성과 이름 규칙을 지키지 않기 시작함. 원인을 해결하는 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Have the totals and growth rates calculated with code execution on the uploaded exports instead of in text.",
    "ko": "합계와 증감률을 글로 쓰지 말고 올린 파일에서 코드 실행으로 계산하게 하기",
    "ok": true
   },
   {
    "t": "Ask Claude to summarize the layout rules and progress so far, then continue the report in a new chat.",
    "ko": "표 구성 규칙과 지금까지의 진행 상황을 요약받은 뒤 새 채팅에서 보고서를 이어 가기",
    "ok": true
   },
   {
    "t": "Have the totals and growth rates recalculated in text on the uploaded exports, with Claude double-checking each one.",
    "ko": "올린 파일을 보고 합계와 증감률을 글로 다시 계산하게 하고, 숫자마다 Claude가 다시 점검하게 하기"
   },
   {
    "t": "Ask Claude to summarize the layout rules and progress so far, then repeat that summary in this chat each hour.",
    "ko": "표 구성 규칙과 지금까지의 진행 상황을 요약받은 뒤, 같은 채팅에서 매시간 그 요약을 다시 붙이기"
   },
   {
    "t": "Switch to the most capable model in this chat so that both the figures and the layout become reliable.",
    "ko": "숫자와 표 구성이 모두 정확해지도록 이 채팅에서 가장 역량 높은 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "두 문제는 원인이 다름. 숫자는 초반부터 계속 조금씩 틀렸으므로 계산을 글로 처리한 기능 선택 문제이고, 코드 실행으로 계산해야 함. 표 규칙은 긴 대화 후반부터 놓치기 시작했으므로 컨텍스트 과부하이고, 요약해서 새 채팅으로 옮겨야 함.",
   "wrongs": [
    "<b>C:</b> 다시 계산하는 방식이 <b>여전히 글</b>이고 확인도 <b>Claude 자신</b>이 함. 같은 유형의 오류가 반복됨.",
    "<b>D:</b> 요약은 받지만 붙이는 곳이 <b>같은 채팅</b>임. 이미 긴 대화가 더 길어져 규칙이 다시 약해짐.",
    "<b>E:</b> 모델을 바꿔도 글로 하는 계산과 가득 찬 대화는 그대로라 두 문제 모두 남음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "두 문제가 각각 언제부터 나타났는지 보고 원인을 따로 찾을 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "1.1",
  "lvl": "기초",
  "q": "Daniel, a sales operations analyst, asks Claude, \"Which of our enterprise accounts renewed late last year, and by how many days?\" Claude replies with a general explanation of why renewals slip and a few example account types. The renewal dates live in the company's CRM (customer relationship management system), which is not connected to Claude. Daniel can export the renewal records as a spreadsheet. What is the MOST appropriate next step?",
  "ko": "영업 운영 분석가 다니엘이 \"작년에 갱신이 늦었던 대기업 고객은 어디이고, 며칠씩 늦었어?\"라고 Claude에게 물음. Claude는 갱신이 늦어지는 일반적인 이유와 고객 유형 예시 몇 가지로 답함. 갱신 날짜는 Claude와 연결되지 않은 회사의 고객 관리 시스템(CRM)에 있음. 다니엘은 갱신 기록을 스프레드시트로 내보낼 수 있음. 가장 적절한 다음 조치는 무엇인가?",
  "opts": [
   {
    "t": "Export the renewal records, attach the file, and ask Claude to list late renewals and the days late using only that file.",
    "ko": "갱신 기록을 내보내 파일을 첨부하고, 그 파일만 근거로 늦은 갱신과 늦어진 일수를 정리하게 하기",
    "ok": true
   },
   {
    "t": "Tell Claude where the renewal records sit in the CRM, and ask it to list late renewals and the days late from there.",
    "ko": "갱신 기록이 고객 관리 시스템의 어디에 있는지 알려 주고, 거기서 늦은 갱신과 늦어진 일수를 정리하게 하기"
   },
   {
    "t": "Export the renewal records, attach the file, and ask Claude to estimate the late renewals from typical industry patterns.",
    "ko": "갱신 기록을 내보내 파일을 첨부하되, 늦은 갱신은 업계의 일반적인 패턴으로 추정하게 하기"
   },
   {
    "t": "Ask the same question again with a role line describing Claude as a senior revenue operations analyst.",
    "ko": "Claude를 선임 매출 운영 분석가로 설정하는 역할 문장을 붙여 같은 질문을 다시 하기"
   }
  ],
  "explain": {
   "good": "Claude는 연결되지 않은 시스템의 정보를 볼 수 없어서 일반론으로 답했음. 갱신 기록을 내보내 첨부하고 그 파일만 근거로 쓰라고 범위를 정하면 실제 고객과 일수를 얻을 수 있음.",
   "wrongs": [
    "<b>B:</b> 위치만 알려 주고 <b>자료를 주지 않음</b>. 연결되지 않은 시스템은 Claude가 열어 볼 수 없음.",
    "<b>C:</b> 파일은 첨부했지만 답의 근거가 <b>업계의 일반적인 패턴</b>임. 다니엘의 실제 고객 기록과 다른 추정이 나옴.",
    "<b>D:</b> 역할을 더해도 Claude가 볼 수 있는 자료는 그대로라 같은 일반론이 나옴."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "필요한 정보가 지금 어디에 있고 Claude가 그곳을 볼 수 있는지 생각할 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "1.1",
  "lvl": "실전",
  "q": "Aisha, a strategy associate, asked Claude to turn her cost-reduction analysis into a one-page briefing. The draft was accurate but flat, so she added, \"Make it more impactful, polished, and professional.\" The new draft uses grander adjectives but is otherwise the same. The briefing goes to the CFO (chief financial officer), who reads only the opening lines and wants every figure traceable to the analysis. What is the BEST revision?",
  "ko": "전략팀 어소시에이트 아이샤가 비용 절감 분석을 한 장짜리 브리핑으로 바꿔 달라고 Claude에게 요청함. 초안은 정확했지만 밋밋해서 \"더 임팩트 있고, 세련되고, 전문적으로 써 줘\"라고 덧붙임. 새 초안은 형용사만 거창해졌고 나머지는 같음. 브리핑은 최고재무책임자(CFO)에게 가는데, CFO는 첫 몇 줄만 읽고 모든 수치의 근거를 분석에서 찾을 수 있기를 원함. 가장 좋은 수정은 무엇인가?",
  "opts": [
   {
    "t": "Replace the added phrase with who the reader is, a conclusion-first rule, and a source note for each figure.",
    "ko": "덧붙인 문구를 빼고, 독자가 누구인지, 결론부터 쓰라는 규칙, 수치마다 근거 표시를 넣기",
    "ok": true
   },
   {
    "t": "Replace the added phrase with who the reader is, plus stronger words such as \"bold, executive-level, and compelling.\"",
    "ko": "덧붙인 문구를 빼고, 독자가 누구인지와 함께 \"과감하고, 임원급이고, 설득력 있게\" 같은 더 강한 표현을 넣기"
   },
   {
    "t": "Replace the added phrase with who the reader is and a rule to state the conclusion first, and drop the figures.",
    "ko": "덧붙인 문구를 빼고, 독자가 누구인지와 결론을 첫 문장에 두라는 규칙을 넣되, 수치는 빼기"
   },
   {
    "t": "Keep the added phrase and switch to a more capable model so the briefing reads at an executive level.",
    "ko": "덧붙인 문구는 두고, 브리핑이 임원 수준으로 읽히도록 더 역량 높은 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "\"임팩트 있고 세련되게\"는 어느 요소의 조건도 정하지 않아 Claude가 무엇을 바꿀지 추측했음. 독자가 CFO라는 맥락, 결론을 먼저 쓰라는 형식, 수치마다 근거를 붙이라는 제약으로 바꿔 써야 결과가 실제로 달라짐.",
   "wrongs": [
    "<b>B:</b> 독자는 밝혔지만 함께 넣은 것이 <b>더 강한 막연한 문구</b>임. 결론을 먼저 쓰라는 형식과 수치의 근거 표시가 여전히 빠져 있음.",
    "<b>C:</b> 독자와 형식은 정했지만 <b>수치를 뺌</b>. CFO는 수치의 근거를 확인하길 원하므로 필요한 내용이 사라짐.",
    "<b>D:</b> 원인은 요청 문구라서 모델을 바꿔도 Claude는 무엇을 바꿔야 하는지 모름."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "덧붙인 문구가 다섯 요소 중 무엇을 정했는지 따져 보고, CFO에 관해 주어진 정보를 활용할 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "1.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Kenji, a consultant, asks Claude: \"You are a senior strategy partner. Summarize yesterday's client workshop.\" Claude returns a generic summary of what strategy workshops usually cover. Kenji's typed notes from the session list the decisions made, their owners, and deadlines. The summary goes to the client's leadership team, who want to see on one page who does what by when. Which TWO additions would MOST improve the next result? (Select TWO.)",
  "ko": "컨설턴트 겐지가 Claude에게 \"너는 선임 전략 파트너야. 어제 고객사 워크숍을 요약해 줘\"라고 요청함. Claude는 전략 워크숍에서 흔히 다루는 내용을 일반적으로 요약해 돌려줌. 겐지가 워크숍 중에 타이핑한 메모에는 결정 사항, 담당자, 마감일이 적혀 있음. 요약은 고객사 경영진에게 가고, 경영진은 누가 언제까지 무엇을 하는지 한 장에서 보고 싶어 함. 다음 결과를 가장 크게 개선할 추가 사항 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Kenji's workshop notes attached as the only source, with an instruction not to add anything that is not in them.",
    "ko": "겐지의 워크숍 메모를 유일한 근거로 첨부하고, 메모에 없는 내용은 더하지 말라는 지시",
    "ok": true
   },
   {
    "t": "A one-page format with a table of decisions, owners, and deadlines, written for the client's leadership team.",
    "ko": "고객사 경영진을 독자로 한, 결정 사항과 담당자와 마감일 표가 들어간 한 장짜리 형식",
    "ok": true
   },
   {
    "t": "Kenji's workshop notes attached as the only source, with permission to add decisions Claude thinks were likely made.",
    "ko": "겐지의 워크숍 메모를 유일한 근거로 첨부하되, 내렸을 법한 결정은 Claude가 더해도 된다는 허용"
   },
   {
    "t": "A one-page format with a table of decisions, owners, and deadlines, filled in from typical workshop outcomes.",
    "ko": "결정 사항과 담당자와 마감일 표가 들어간 한 장짜리 형식을 일반적인 워크숍 결과로 채우라는 지시"
   },
   {
    "t": "A stronger role line that makes Claude a managing partner with twenty years of client workshop experience.",
    "ko": "Claude를 고객 워크숍 경험 20년의 대표 파트너로 설정하는 더 강한 역할 문장"
   }
  ],
  "explain": {
   "good": "역할만 있고 맥락이 없어서 결과가 일반론이 됐음. 실제 결정 내용은 겐지의 메모에만 있으므로 메모를 근거로 주고 그 밖의 내용은 더하지 말라고 해야 함. 경영진이 원하는 형태도 정해져 있으므로 결정, 담당자, 마감일 표가 들어간 한 장 형식을 처음부터 밝혀야 함.",
   "wrongs": [
    "<b>C:</b> 메모를 주었지만 <b>내렸을 법한 결정을 더하게</b> 허용함. 실제로 내리지 않은 결정이 경영진에게 갈 수 있음.",
    "<b>D:</b> 형식은 맞지만 표를 <b>일반적인 워크숍 결과로</b> 채움. 실제 담당자와 마감일이 들어가지 않음.",
    "<b>E:</b> 역할을 더 강하게 해도 맥락은 여전히 빠져 있음. 처음 결과가 일반적이었던 원인이 그대로임."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "처음 프롬프트에 이미 있던 요소와 빠진 요소를 나눈 뒤, 빠진 정보가 어디에 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "1.2",
  "lvl": "실전",
  "q": "Beatriz, a retail expansion manager, asked Claude which of three neighborhoods is best for a six-month pop-up store, and Claude recommended the riverside district. Her director now wants the reasoning behind the choice for Thursday's investment committee. Beatriz has a requirements brief covering budget, foot traffic, and lease terms, plus a data sheet for each neighborhood, but none of these were used in the first prompt. What should she do next?",
  "ko": "리테일 확장 매니저 베아트리스가 6개월 팝업 스토어 자리로 세 동네 중 어디가 가장 좋은지 Claude에게 물었고, Claude는 강변 지구를 추천함. 이제 팀장은 목요일 투자위원회를 위해 이 선택의 근거를 원함. 베아트리스에게는 예산, 유동 인구, 임대 조건을 담은 요구 사항 문서와 동네별 데이터 시트가 있지만, 첫 프롬프트에는 하나도 쓰지 않았음. 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Set the recommendation aside, have Claude propose criteria from the brief, confirm them, then score each neighborhood.",
    "ko": "추천은 일단 내려놓고, 요구 사항 문서로 Claude에게 기준을 제안받아 확인한 뒤, 동네마다 점수를 매기기",
    "ok": true
   },
   {
    "t": "Keep the recommendation, have Claude propose criteria from the brief, confirm them, then use them to justify the riverside choice.",
    "ko": "추천은 유지하고, 요구 사항 문서로 Claude에게 기준을 제안받아 확인한 뒤, 그 기준으로 강변 지구 선택을 뒷받침하기"
   },
   {
    "t": "Set the recommendation aside, have Claude propose criteria and score each neighborhood in one reply, then confirm the criteria.",
    "ko": "추천은 일단 내려놓고, 기준 제안과 동네별 점수를 Claude에게 한 번에 받은 뒤, 기준을 확인하기"
   },
   {
    "t": "Ask Claude to list the reasons it recommended the riverside district, with a supporting data point for each reason.",
    "ko": "Claude가 강변 지구를 추천한 이유를 이유마다 뒷받침하는 데이터와 함께 정리하게 하기"
   }
  ],
  "explain": {
   "good": "추천을 먼저 받고 근거를 나중에 요청하면 근거가 이미 정한 결론에 맞춰짐. 요구 사항 문서로 기준을 먼저 세우고 사람이 확인한 뒤 점수를 매겨야 위원회에 내놓을 판단 과정이 단계별로 남음. 그 결과가 강변 지구를 다시 가리키면 그때 추천의 근거가 생김.",
   "wrongs": [
    "<b>B:</b> 기준을 세우지만 쓰임새가 <b>정해 둔 결론 뒷받침</b>임. 기준과 점수가 결론에 맞춰질 수 있음.",
    "<b>C:</b> 기준 확인 시점이 <b>점수를 매긴 뒤</b>임. 기준이 틀렸다면 세 동네의 점수가 모두 함께 틀린 뒤에야 알게 됨.",
    "<b>D:</b> 이미 나온 결론의 이유를 나중에 쓰게 하는 방식이라 근거가 결론에 맞춰지고, 요구 사항 문서도 여전히 쓰이지 않음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "근거를 결론보다 먼저 만드는지 나중에 만드는지에 따라 근거의 성격이 어떻게 달라지는지 생각할 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "1.2",
  "lvl": "실전",
  "q": "Yusuf, a product analyst, has been writing two unrelated quarterly reports in a single chat, one for a meal-kit app and one for a fitness tracker, uploading each product's data as he goes. The meal-kit report is finished and approved. The latest draft of the fitness tracker report quotes a retention figure that comes from the meal-kit data. He still has three sections of the fitness report to write. What should he do next?",
  "ko": "제품 분석가 유수프가 서로 관련 없는 분기 보고서 두 개를 한 채팅에서 쓰고 있음. 하나는 밀키트 앱, 하나는 피트니스 트래커 보고서이고, 진행하면서 각 제품의 데이터를 올림. 밀키트 보고서는 완성해서 승인까지 받음. 그런데 피트니스 트래커 보고서의 최신 초안에 밀키트 데이터에서 나온 유지율 수치가 인용됨. 피트니스 보고서는 아직 세 섹션이 남음. 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Move the fitness report to a new chat with only the fitness data and the checked sections, then fix the quoted figure.",
    "ko": "피트니스 데이터와 확인을 마친 섹션만 가지고 새 채팅으로 옮긴 뒤, 잘못 인용된 수치를 고치기",
    "ok": true
   },
   {
    "t": "Keep the fitness report in this chat and tell Claude to ignore the meal-kit data, then fix the quoted figure.",
    "ko": "피트니스 보고서는 이 채팅에 두고 밀키트 데이터는 무시하라고 Claude에게 말한 뒤, 잘못 인용된 수치를 고치기"
   },
   {
    "t": "Move the fitness report to a new chat with all the data from this chat, including the meal-kit files, then fix the quoted figure.",
    "ko": "밀키트 파일을 포함해 이 채팅의 데이터를 모두 가지고 새 채팅으로 옮긴 뒤, 잘못 인용된 수치를 고치기"
   },
   {
    "t": "Fix the quoted figure by hand and continue in this chat, since only one number has gone wrong so far.",
    "ko": "지금까지 틀린 숫자는 하나뿐이니 그 수치만 손으로 고치고 이 채팅에서 계속하기"
   }
  ],
  "explain": {
   "good": "서로 독립된 작업은 별도 대화에서 해야 내용이 섞이지 않음. 피트니스 보고서에 밀키트 수치가 들어온 것은 두 작업이 한 대화에 섞인 결과이므로, 피트니스 데이터와 확인을 마친 섹션만 가지고 새 채팅으로 옮겨야 남은 세 섹션도 섞이지 않음.",
   "wrongs": [
    "<b>B:</b> 밀키트 데이터를 <b>같은 대화에 남겨 둔 채</b> 무시하라고만 함. 두 제품의 자료가 계속 한 대화에 있어 다시 섞일 수 있음.",
    "<b>C:</b> 새 채팅으로 옮기지만 <b>밀키트 파일까지</b> 가져감. 섞임의 원인을 그대로 옮긴 것임.",
    "<b>D:</b> 눈에 띈 수치 하나만 고치면 남은 세 섹션에서도 같은 섞임이 생길 수 있음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "두 보고서가 서로의 결과를 필요로 하는지, 수치가 섞인 원인이 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "1.2",
  "lvl": "기초",
  "multi": 2,
  "q": "Rina, a market analyst, will use Research to study the domestic plant-based dairy market for an internal strategy deck. Last time, a similar request came back with confident market-size figures she could not trace, and some answers wandered into unrelated beverage categories. This time she wants results she can check one by one before they go into the deck. Which TWO instructions should her prompt include? (Select TWO.)",
  "ko": "시장 분석가 리나가 사내 전략 자료에 쓰려고 연구 기능으로 국내 식물성 유제품 시장을 조사하려 함. 지난번 비슷한 요청에서는 근거를 찾을 수 없는 시장 규모 수치가 자신 있게 나왔고, 일부 답은 관련 없는 음료 분야로 벗어났음. 이번에는 자료에 넣기 전에 하나씩 확인할 수 있는 결과를 원함. 프롬프트에 넣어야 할 지시 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Limit the request to three named questions and say which source types, such as industry reports, to favor.",
    "ko": "요청을 이름 붙인 질문 세 개로 한정하고, 업계 보고서처럼 우선할 출처 유형을 밝히기",
    "ok": true
   },
   {
    "t": "Require a link and publication date for every figure, and a \"could not confirm\" label where none is found.",
    "ko": "모든 수치에 링크와 발행일을 요구하고, 출처를 찾지 못하면 \"확인 불가\"로 표시하게 하기",
    "ok": true
   },
   {
    "t": "Require a link and publication date for every figure, and a best estimate where no source is found.",
    "ko": "모든 수치에 링크와 발행일을 요구하되, 출처를 찾지 못하면 최선의 추정치를 넣게 하기"
   },
   {
    "t": "Limit the request to three named questions and say Claude may answer them from what it already knows.",
    "ko": "요청을 이름 붙인 질문 세 개로 한정하고, Claude가 이미 아는 내용으로 답해도 된다고 하기"
   },
   {
    "t": "Ask Claude to rate its confidence in each figure so that the weaker figures can be dropped later.",
    "ko": "나중에 약한 수치를 뺄 수 있도록 수치마다 Claude가 확신 정도를 매기게 하기"
   }
  ],
  "explain": {
   "good": "조사는 질문과 출처를 엄격하게 정하는 작업임. 질문을 세 개로 한정하고 우선할 출처를 밝히면 관련 없는 분야로 벗어나는 일이 줄어듦. 수치마다 링크와 발행일을 요구하고 찾지 못하면 \"확인 불가\"로 표시하게 하면 근거 없는 수치를 채워 넣는 일이 줄고, 리나가 하나씩 확인할 수 있음.",
   "wrongs": [
    "<b>C:</b> 출처가 없을 때 <b>추정치를 넣게</b> 함. 근거 없는 수치가 다시 들어가 지난번 문제가 반복됨.",
    "<b>D:</b> 질문은 한정했지만 답의 근거를 <b>Claude가 이미 아는 내용</b>으로 허용함. 학습한 기억으로 만든 내용은 실제 출처와 구분하기 어려움.",
    "<b>E:</b> Claude의 확신 정도는 정확성의 근거가 될 수 없음. 리나가 확인할 링크도 남지 않음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "지난번의 두 가지 문제(근거 없는 수치, 벗어난 범위)를 각각 막는 지시를 찾을 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "1.2",
  "lvl": "기초",
  "q": "Hannah, a store operations coordinator, needs an announcement email about a new branch opening for regular customers. To get it right, her prompt spells out every sentence of the email word for word, and Claude returns almost exactly what she wrote. She feels she might as well have written it herself. She wants a draft that fits the audience but saves her time. What is the BEST change to her prompt?",
  "ko": "매장 운영 코디네이터 한나는 단골 고객에게 보낼 새 지점 오픈 안내 이메일이 필요함. 제대로 쓰려고 프롬프트에 이메일의 모든 문장을 그대로 적었더니, Claude는 한나가 쓴 것과 거의 같은 글을 돌려줌. 한나는 차라리 직접 쓰는 편이 나았겠다고 느낌. 독자에게 맞으면서 시간도 아끼는 초안을 원함. 프롬프트를 가장 잘 바꾼 것은 무엇인가?",
  "opts": [
   {
    "t": "Specify the readers, the tone, and the structure of the email, and let Claude choose the wording of each sentence.",
    "ko": "독자, 어조, 이메일 구성을 정하고 문장마다의 표현은 Claude가 고르게 하기",
    "ok": true
   },
   {
    "t": "Specify the readers, the tone, and the structure of the email, and keep spelling out the wording of each sentence.",
    "ko": "독자, 어조, 이메일 구성을 정하고 문장마다의 표현도 계속 그대로 적어 주기"
   },
   {
    "t": "Drop the readers, the tone, and the structure of the email, and let Claude choose everything about it freely.",
    "ko": "독자, 어조, 이메일 구성을 빼고 모든 것을 Claude가 자유롭게 정하게 하기"
   },
   {
    "t": "Keep the full sentence list and ask Claude to produce five variations so she can choose her favorite one.",
    "ko": "모든 문장을 적은 목록은 그대로 두고, 마음에 드는 것을 고르도록 변형 다섯 개를 받기"
   }
  ],
  "explain": {
   "good": "초안 작성은 독자, 어조, 형식은 작성자가 정하고 단어 선택과 문장은 Claude에게 맡기는 작업임. 모든 문장을 지정하면 Claude가 쓸 부분이 없어 직접 쓰는 것과 차이가 없음.",
   "wrongs": [
    "<b>B:</b> 형태는 정했지만 <b>문장까지 계속 지정</b>함. 지금과 같은 결과가 나와 시간이 줄지 않음.",
    "<b>C:</b> 문장을 맡기는 것은 맞지만 <b>독자, 어조, 구성까지 뺌</b>. 단골 고객에게 맞는지 보장할 수 없는 일반적인 초안이 나올 수 있음.",
    "<b>D:</b> 모든 문장이 정해진 상태에서 변형을 받아도 차이가 거의 없음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "초안 작성에서 작성자가 정할 부분과 Claude에게 맡길 부분이 무엇인지 나눠 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "1.3",
  "lvl": "기초",
  "q": "Omar, a grants officer, gets a draft cover letter for a foundation grant from Claude. He feels something is off but cannot say what. He is about to reply, \"This isn't quite right, try again,\" when a colleague suggests he first work out what is actually wrong before sending any feedback. The letter is due to the foundation in two weeks. What should Omar do FIRST?",
  "ko": "지원금 담당자 오마르가 재단 지원금 신청용 커버레터 초안을 Claude에게 받음. 뭔가 아쉽다고 느끼지만 무엇이 문제인지 말하지 못함. \"좀 아닌 것 같아, 다시 해 줘\"라고 답하려는 참에, 동료가 피드백을 보내기 전에 실제로 무엇이 문제인지부터 찾아보라고 권함. 커버레터는 2주 뒤 재단에 제출함. 오마르가 가장 먼저 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Compare the draft and his prompt against the five prompt elements himself, and name which element falls short.",
    "ko": "오마르가 직접 초안과 프롬프트를 다섯 요소와 대조해 어느 요소가 부족한지 이름 붙이기",
    "ok": true
   },
   {
    "t": "Compare the draft and his prompt against the five prompt elements himself, then rewrite the whole prompt from scratch.",
    "ko": "오마르가 직접 초안과 프롬프트를 다섯 요소와 대조한 뒤, 프롬프트 전체를 처음부터 다시 쓰기"
   },
   {
    "t": "Compare the draft and his prompt against the five prompt elements himself, then make every element longer.",
    "ko": "오마르가 직접 초안과 프롬프트를 다섯 요소와 대조한 뒤, 모든 요소를 더 길게 늘려 쓰기"
   },
   {
    "t": "Send \"This isn't quite right, try again\" as planned and compare the new version with the first one.",
    "ko": "계획대로 \"좀 아닌 것 같아, 다시 해 줘\"를 보내고 새 버전을 첫 버전과 비교하기"
   }
  ],
  "explain": {
   "good": "\"뭔가 아쉽다\"는 느낌만으로 피드백을 보내면 Claude도 무엇을 바꿀지 추측하게 됨. 먼저 다섯 요소와 대조해 어느 요소가 문제인지 이름을 붙여야 다음 수정이 그 요소 하나를 겨냥할 수 있음. 이름을 못 붙이면 다음 수정도 추측이 됨.",
   "wrongs": [
    "<b>B:</b> 대조는 했지만 다음 행동이 <b>프롬프트 전체 재작성</b>임. 잘 된 부분까지 잃고 무엇이 문제였는지도 남지 않음.",
    "<b>C:</b> 대조는 했지만 <b>모든 요소를 길게</b> 늘림. 부족한 요소를 찾아내지 않아 수정이 원인을 겨냥하지 못함.",
    "<b>D:</b> \"다시 해 줘\"는 기준 없는 요구라 Claude가 무엇을 바꿔야 할지 모름. 비슷한 버전이 다시 나올 가능성이 큼."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "피드백을 보내기 전에 오마르가 스스로 답할 수 있어야 하는 질문이 무엇인지 생각할 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "1.3",
  "lvl": "실전",
  "q": "Each quarter, Celine, a compliance analyst, uses a Claude Project to produce a vendor risk report. This quarter the report used last year's layout, which the audit team has retired. She replaced the old layout guide in the Project's knowledge base with the new one and deleted the old file, but the next report still used the retired layout. The Project also uses a report-formatting Skill she uploaded last year, which she has not touched. What should she do next?",
  "ko": "컴플라이언스 분석가 셀린은 분기마다 Claude 프로젝트에서 공급업체 위험 보고서를 만듦. 이번 분기 보고서는 감사팀이 폐지한 작년 양식으로 나옴. 셀린은 프로젝트 지식 기반의 옛 양식 안내서를 새 안내서로 바꾸고 옛 파일을 지웠지만, 다음 보고서도 폐지된 양식으로 나옴. 이 프로젝트는 셀린이 작년에 올린 보고서 서식 스킬도 쓰는데, 이 스킬은 손대지 않았음. 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Update the report-formatting Skill to the new layout and upload it again, then rerun the report in a new chat.",
    "ko": "보고서 서식 스킬을 새 양식으로 고쳐 다시 올린 뒤, 새 채팅에서 보고서를 다시 만들기",
    "ok": true
   },
   {
    "t": "Update the Project instructions to say \"use the new layout,\" leave the Skill as it is, then rerun the report.",
    "ko": "프로젝트 지침에 \"새 양식을 쓸 것\"이라고 적고 스킬은 그대로 둔 뒤, 보고서를 다시 만들기"
   },
   {
    "t": "Upload the new layout guide to the Project's knowledge base again, leave the Skill as it is, then rerun the report.",
    "ko": "새 양식 안내서를 프로젝트 지식 기반에 한 번 더 올리고 스킬은 그대로 둔 뒤, 보고서를 다시 만들기"
   },
   {
    "t": "Switch the Project to a more capable model with a higher effort level, then rerun the report in a new chat.",
    "ko": "프로젝트를 더 역량 높은 모델과 더 높은 노력 수준으로 바꾼 뒤, 새 채팅에서 보고서를 다시 만들기"
   }
  ],
  "explain": {
   "good": "지식 기반을 고쳐도 같은 양식이 나왔으므로 원인은 다른 층에 있음. 작년에 올린 서식 스킬이 옛 양식을 그대로 담고 있을 가능성이 크므로, 스킬을 새 양식으로 고쳐 다시 올려야 함. 낡은 설정은 문제를 일으킨 층을 찾아 그 층을 고쳐야 해결됨.",
   "wrongs": [
    "<b>B:</b> 고치는 층이 <b>프로젝트 지침</b>이고 스킬은 그대로임. 옛 양식을 담은 스킬이 남아 있어 지침과 스킬이 서로 다른 양식을 가리키게 됨.",
    "<b>C:</b> 이미 고친 <b>지식 기반</b>을 다시 손봄. 지식 기반을 바꿔도 결과가 같았으므로 원인은 그 층에 없음.",
    "<b>D:</b> 모델과 노력 수준은 추론의 깊이를 바꿀 뿐 스킬에 담긴 옛 양식을 고치지 못함."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "지식 기반을 고친 뒤에도 결과가 같았다면 아직 손대지 않은 층이 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "1.3",
  "lvl": "기초",
  "q": "Marta, a customer success manager, gets weak churn-risk summaries from Claude for her weekly account review. Her teammate suggests changing three things at once: switching to the most capable model, rewriting the whole prompt, and turning on Research. Marta wants to know what actually fixes the problem, so she can reuse the same fix every week without guessing. What is the BEST approach?",
  "ko": "고객 성공 매니저 마르타가 주간 고객 점검용 이탈 위험 요약을 Claude에게 받는데 결과가 약함. 팀 동료는 가장 역량 높은 모델로 바꾸기, 프롬프트 전체 다시 쓰기, 연구 기능 켜기를 한꺼번에 하자고 제안함. 마르타는 무엇이 실제로 문제를 고치는지 알아서, 매주 추측 없이 같은 수정을 다시 쓰고 싶음. 가장 좋은 방법은 무엇인가?",
  "opts": [
   {
    "t": "Change one thing at a time, starting with checking the prompt's elements, and compare each result with the last one.",
    "ko": "프롬프트 요소 점검부터 시작해 한 번에 하나씩 바꾸고, 결과를 매번 직전 결과와 비교하기",
    "ok": true
   },
   {
    "t": "Change one thing at a time, starting with the most capable model, and compare each result with the last one.",
    "ko": "가장 역량 높은 모델부터 시작해 한 번에 하나씩 바꾸고, 결과를 매번 직전 결과와 비교하기"
   },
   {
    "t": "Change all three things at once as suggested, and compare the new result with the last one to confirm the fix.",
    "ko": "제안대로 세 가지를 한꺼번에 바꾸고, 새 결과를 직전 결과와 비교해 고쳐졌는지 확인하기"
   },
   {
    "t": "Keep the prompt as it is and run it several more times, then reuse whichever summary turns out strongest.",
    "ko": "프롬프트는 그대로 두고 몇 번 더 실행한 뒤, 가장 나은 요약을 골라 다시 쓰기"
   }
  ],
  "explain": {
   "good": "여러 가지를 동시에 바꾸면 무엇이 효과였는지 알 수 없어 매주 다시 쓸 수정 방법이 남지 않음. 한 번에 하나씩 바꾸고 이전 결과와 비교하되, 확인 비용이 가장 낮은 프롬프트 요소 점검부터 시작해야 함.",
   "wrongs": [
    "<b>B:</b> 하나씩 바꾸는 것은 맞지만 <b>모델부터</b> 시작함. 진단 순서를 거꾸로 밟아 비용이 큰 조치를 먼저 함.",
    "<b>C:</b> <b>세 가지를 한꺼번에</b> 바꿈. 결과가 나아져도 어느 변경 덕분인지 알 수 없어 매주 다시 쓸 수 없음.",
    "<b>D:</b> 요청에 빠진 것이 원인이면 몇 번을 다시 실행해도 같은 약점이 남음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "마르타가 원하는 것이 이번 결과 하나인지, 매주 다시 쓸 수정 방법인지 생각할 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "1.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Jae-won, a procurement analyst, uploads this year's and last year's versions of a software licensing contract and asks Claude to \"look over the renewal.\" Claude rewrites this year's contract in plain language. What Jae-won actually needs for tomorrow's budget meeting is to see which terms changed from last year, such as price, seat count, and notice period, laid out so colleagues can scan them quickly. Which TWO revisions would BEST fix the request? (Select TWO.)",
  "ko": "구매 분석가 재원이 소프트웨어 라이선스 계약서의 올해본과 작년본을 올리고 \"갱신 건 좀 봐 줘\"라고 요청함. Claude는 올해 계약서를 쉬운 말로 다시 써 줌. 재원이 내일 예산 회의에 실제로 필요한 것은 가격, 사용자 수, 해지 통보 기간처럼 작년과 달라진 조건을 동료들이 빠르게 훑어볼 수 있게 정리한 자료임. 요청을 가장 잘 고치는 수정 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Name the task as comparing the two versions and identifying every term that changed from last year.",
    "ko": "작업을 \"두 버전을 비교해 작년과 달라진 조건을 모두 찾기\"로 분명히 정하기",
    "ok": true
   },
   {
    "t": "Set the output as a table with columns for the term, last year's wording, and this year's wording.",
    "ko": "출력 형식을 조건, 작년 문구, 올해 문구 열로 된 표로 정하기",
    "ok": true
   },
   {
    "t": "Name the task as rewriting both versions in plain language and identifying every term that seems important.",
    "ko": "작업을 \"두 버전을 모두 쉬운 말로 다시 쓰고 중요해 보이는 조건을 찾기\"로 정하기"
   },
   {
    "t": "Set the output as a table with columns for the term and this year's wording, leaving last year's version aside.",
    "ko": "출력 형식을 조건과 올해 문구 열로 된 표로 정하고, 작년 버전은 제외하기"
   },
   {
    "t": "Add a role line asking Claude to act as an experienced procurement lawyer reviewing software contracts.",
    "ko": "소프트웨어 계약을 검토하는 경험 많은 구매 법무 담당자 역할을 맡기는 문장을 더하기"
   }
  ],
  "explain": {
   "good": "\"봐 줘\"는 할 일을 정하지 않은 모호한 지시라서 Claude가 쉬운 말로 다시 쓰기를 골랐음. 필요한 일은 두 버전을 비교해 달라진 조건을 찾는 것이므로 작업 동사를 분명히 해야 함. 동료가 빠르게 훑어볼 수 있게 작년과 올해 문구를 한 줄에서 비교하는 표로 형식도 정해야 함.",
   "wrongs": [
    "<b>C:</b> 작업이 다시 <b>쉬운 말로 다시 쓰기</b>이고 찾는 대상도 <b>중요해 보이는 조건</b>임. 무엇이 바뀌었는지는 여전히 나오지 않음.",
    "<b>D:</b> 표는 정했지만 <b>작년 문구를 뺌</b>. 비교할 기준이 사라져 무엇이 바뀌었는지 볼 수 없음.",
    "<b>E:</b> 역할을 정해도 할 일과 결과 형태는 정해지지 않음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "받은 결과가 어긋난 이유가 동사에 있는지, 형태에 있는지, 둘 다인지 나눠 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "2.1",
  "lvl": "기초",
  "q": "Lucia, a finance analyst, uploads seven regional sales reports and asks Claude for a combined summary for the quarterly business review. The six short reports from smaller regions are summarized in clear detail. The longest report, from the largest region that brings in most of the revenue, gets two general sentences. Lucia has time to check only part of the summary today. Which part should she verify FIRST?",
  "ko": "재무 분석가 루시아가 지역별 판매 보고서 7개를 올리고 분기 사업 검토에 쓸 통합 요약을 Claude에게 요청했음. 작은 지역의 짧은 보고서 6개는 자세하고 분명하게 요약됐음. 매출 대부분을 차지하는 가장 큰 지역의 가장 긴 보고서는 일반적인 문장 두 개로만 처리됐음. 오늘은 요약의 일부만 확인할 시간이 있음. 가장 먼저 확인할 부분은 무엇인가?",
  "opts": [
   {
    "t": "The overall layout and headings, compared against last quarter's summary, since a consistent format suggests nothing is missing.",
    "ko": "전체 구성과 제목을 지난 분기 요약과 대조하기. 형식이 같으면 빠진 것이 없다는 뜻이기 때문"
   },
   {
    "t": "The sections on the six smaller regions, compared line by line against those reports, since most detail sits there.",
    "ko": "작은 지역 6곳 부분을 각 보고서와 한 줄씩 대조하기. 자세한 내용이 대부분 그곳에 있기 때문"
   },
   {
    "t": "The section on the largest region, compared line by line against that region's full report, since gaps cluster there.",
    "ko": "가장 큰 지역 부분을 그 지역 보고서 원문과 한 줄씩 대조하기. 누락이 그곳에 몰려 있기 때문",
    "ok": true
   },
   {
    "t": "The section on the largest region, compared against Claude's own answer on whether anything from that report was left out.",
    "ko": "가장 큰 지역 부분을 그 보고서에서 빠진 것이 있는지 물었을 때 Claude가 한 답과 대조하기"
   }
  ],
  "explain": {
   "good": "여러 파일을 요약할 때 누락은 Claude의 주의가 가장 낮은 곳에 몰리고, 그곳이 가장 중요한 파일인 경우가 많음. 매출 대부분을 차지하는 지역이 두 문장으로 처리된 것이 바로 그 신호이므로 그 부분을 원문과 먼저 대조해야 함.",
   "wrongs": [
    "<b>A:</b> 형식이 같다는 것은 내용이 빠짐없다는 증거가 아님.",
    "<b>B:</b> 확인 대상이 <b>잘 요약된 작은 지역</b>임. 짧은 파일이 잘 요약됐다는 것은 가장 중요한 파일의 누락을 가려 줄 뿐임.",
    "<b>D:</b> 대조 기준이 <b>Claude 자신의 답</b>임. 빠진 것이 있는지 Claude에게 묻고 그 답을 믿는 것은 완전성 점검이 아님."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "요약에서 어느 부분이 가장 중요하고 어느 부분이 가장 짧게 처리됐는지 맞춰 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "2.1",
  "lvl": "실전",
  "q": "Andre, a support operations manager, asks Claude to draft a customer FAQ for a new line of refurbished laptops, using the product sheet and the current warranty policy. Management has not yet decided whether refurbished units get the same warranty as new ones. The draft states confidently that they do. Andre has already checked the other answers against the product sheet, and they are correct. What should he do next?",
  "ko": "고객지원 운영 매니저 안드레가 제품 설명서와 현재 보증 정책을 바탕으로 새 리퍼비시 노트북 제품군의 고객 FAQ 초안을 Claude에게 요청했음. 리퍼비시 제품에 새 제품과 같은 보증을 줄지는 경영진이 아직 정하지 않았음. 그런데 초안은 같은 보증을 준다고 확신 있게 적었음. 다른 답변은 이미 제품 설명서와 대조했고 모두 맞았음. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Treat the warranty answer as needing human correction, and hold it until the policy owner decides what the warranty will be.",
    "ko": "보증 답변을 사람의 수정 필요로 판정하고 정책 책임자가 보증 내용을 정할 때까지 보류하기",
    "ok": true
   },
   {
    "t": "Treat the warranty answer as needing human correction, and ask Claude to pick the most likely decision for the time being.",
    "ko": "보증 답변을 사람의 수정 필요로 판정하고 당분간은 Claude에게 가장 그럴듯한 결정을 고르게 하기"
   },
   {
    "t": "Treat the warranty answer as needing revision, and ask Claude to rewrite it from the current warranty policy before publishing.",
    "ko": "보증 답변을 수정 후 사용으로 판정하고 게시 전에 현재 보증 정책을 근거로 Claude에게 다시 쓰게 하기"
   },
   {
    "t": "Treat the whole FAQ as needing human correction, and discard it so that the support team writes a new one from scratch.",
    "ko": "FAQ 전체를 사람의 수정 필요로 판정하고 폐기해 지원팀이 처음부터 새로 쓰게 하기"
   }
  ],
  "explain": {
   "good": "리퍼비시 보증은 아직 정해지지 않은 경영 판단이라 Claude가 근거를 가질 수 없는 내용임. 다시 요청해도 고칠 수 없으므로 사람의 수정 필요로 판정하고, 결정권자가 정할 때까지 그 답변만 보류해야 함. 이미 확인한 다른 답변은 그대로 쓸 수 있음.",
   "wrongs": [
    "<b>B:</b> 결정하는 주체가 <b>Claude</b>임. 사람의 판단이 필요한 내용을 Claude의 추측으로 채우면 고객에게 틀린 약속을 할 수 있음.",
    "<b>C:</b> 판정이 <b>수정 후 사용</b>임. 현재 보증 정책에는 리퍼비시 결정이 없어 다시 써도 근거가 생기지 않음.",
    "<b>D:</b> 판정 범위가 <b>FAQ 전체</b>이고 다음 조치가 폐기임. 이미 확인한 답변까지 버리게 됨."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "다시 요청하면 Claude가 이 답변의 근거를 찾을 수 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "2.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Wei, a marketing analyst, has a Claude-drafted weekly market report ready for the sales director. Wei has already confirmed that all five requested sections are present and that each figure matches the source files. Reading it again, Wei notices lines such as 'conversion rose 12%' and 'we recommend moving budget to video ads,' with no further explanation. Which TWO checks should Wei run next before sending? (Select TWO.)",
  "ko": "마케팅 분석가 웨이가 영업 이사에게 보낼 주간 시장 보고서 초안을 Claude로 만들었음. 요청한 다섯 섹션이 모두 있고 수치가 원본 파일과 일치하는 것은 이미 확인했음. 다시 읽어 보니 “전환율 12% 상승”, “영상 광고로 예산 이동을 권고함” 같은 문장이 아무 설명 없이 들어 있음. 보내기 전에 다음으로 할 점검 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Check that every number states its unit, time period, and comparison baseline, and add any that are missing.",
    "ko": "모든 숫자에 단위, 기간, 비교 기준이 있는지 확인하고 빠진 것을 채우기",
    "ok": true
   },
   {
    "t": "Check that every number states its unit, time period, and baseline by asking Claude to confirm it, and accept its answer.",
    "ko": "모든 숫자에 단위, 기간, 비교 기준이 있는지 Claude에게 확인하게 하고 그 답을 받아들이기"
   },
   {
    "t": "Check that every recommendation is backed by specific data in the report, and cut or support any that are not.",
    "ko": "모든 권고에 보고서 안의 구체적인 근거 데이터가 있는지 확인하고, 없는 것은 빼거나 근거를 보태기",
    "ok": true
   },
   {
    "t": "Check that every section of the report has the same length and heading style, so that it looks consistent and finished.",
    "ko": "보고서가 일관되고 완성돼 보이도록 모든 섹션의 길이와 제목 형식이 같은지 확인하기"
   },
   {
    "t": "Check that every recommendation in the report sounds confident and decisive, so that the director does not doubt the advice.",
    "ko": "이사가 조언을 의심하지 않도록 보고서의 모든 권고가 확신 있고 단호하게 들리는지 확인하기"
   }
  ],
  "explain": {
   "good": "요구 사항과 원자료는 이미 통과했고 남은 것은 전문 기준임. 기간과 비교 기준 없는 “12% 상승”은 해석할 수 없음. 근거 없는 권고도 그대로 쓸 수 없음. 숫자의 단위와 기간, 권고의 근거 데이터를 사람이 확인해야 함.",
   "wrongs": [
    "<b>B:</b> 확인하는 주체가 <b>Claude 자신</b>임. 같은 모델의 확인은 외부 기준이 아님.",
    "<b>D:</b> 형식의 일관성은 전문 기준 충족 여부를 알려 주지 않음.",
    "<b>E:</b> 점검 기준이 <b>어조</b>임. 확신 어조는 근거가 아니고 오히려 근거 없는 권고를 더 그럴듯하게 만듦."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "이미 통과한 기준점과 아직 보지 않은 기준점을 나눠 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "2.2",
  "lvl": "기초",
  "q": "Ji-ho, a compliance coordinator, asks Claude to summarize which clauses in an uploaded carrier agreement cover liability for damaged goods. At the end of its answer, Claude adds 'Confidence: 9/10' and lists four clause numbers. The summary will be used in a dispute with the carrier next week. What is the MOST appropriate way to treat this summary?",
  "ko": "컴플라이언스 코디네이터 지호가 업로드한 운송사 계약서에서 화물 파손 책임을 다루는 조항을 요약해 달라고 Claude에게 요청했음. Claude는 답 끝에 “확신도: 9/10”을 붙이고 조항 번호 네 개를 제시했음. 요약은 다음 주 운송사와의 분쟁에 쓰임. 이 요약을 어떻게 다루는 것이 가장 적절한가?",
  "opts": [
   {
    "t": "Check each listed clause number and its wording against the uploaded agreement only if the confidence score falls below 8/10.",
    "ko": "확신도 점수가 8/10 아래일 때만 제시된 조항 번호와 문구를 업로드한 계약서와 대조하기"
   },
   {
    "t": "Check each listed clause number and its wording by asking Claude why it gave a 9/10 score, and use the summary if that holds.",
    "ko": "Claude에게 9/10을 준 이유를 물어 조항 번호와 문구를 점검하고, 설명이 그럴듯하면 요약을 쓰기"
   },
   {
    "t": "Use the summary as it is, since Claude gave a high confidence score and listed specific clause numbers for each point.",
    "ko": "Claude가 높은 확신도를 주고 항목마다 구체적인 조항 번호를 댔으므로 요약을 그대로 쓰기"
   },
   {
    "t": "Check each listed clause number and its wording against the uploaded agreement itself, whatever confidence score is shown.",
    "ko": "확신도 점수와 관계없이 제시된 조항 번호와 문구를 업로드한 계약서 원문과 하나씩 대조하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "Claude가 스스로 매긴 확신도는 정확성의 증거가 아님. 분쟁에 쓰일 자료이므로 조항 번호와 문구를 계약서 원본과 직접 대조해야 함.",
   "wrongs": [
    "<b>A:</b> 대조 여부를 <b>확신도 점수</b>로 정함. 점수가 높아도 틀린 조항일 수 있음.",
    "<b>B:</b> 확인 수단이 <b>Claude의 설명</b>임. 같은 모델의 두 번째 답은 외부 기준이 아님.",
    "<b>C:</b> 높은 확신도와 구체적인 번호는 원문과 대조하기 전까지 아무것도 보장하지 않음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "확신도 점수를 누가 매겼는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "2.2",
  "lvl": "실전",
  "q": "Martin, a strategy associate, used Claude's Research feature to gather recent findings on remote-work productivity for a client workshop. The report cites twelve sources with links, and its main conclusion rests on three of them. Martin has skimmed the report, and it reads well and seems balanced. The workshop slides go to the client on Monday. What should he do next?",
  "ko": "전략팀 어소시에이트 마틴이 고객 워크숍에 쓰려고 Claude의 연구 기능으로 원격 근무 생산성에 관한 최근 연구 결과를 모았음. 보고서는 링크와 함께 출처 12개를 인용하고, 핵심 결론은 그중 세 개를 근거로 삼음. 보고서를 훑어보니 잘 읽히고 균형도 잡혀 보임. 워크숍 슬라이드는 월요일에 고객에게 감. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Count the cited sources and use the report as it is, since twelve linked sources make the conclusion well supported.",
    "ko": "출처 수를 세어 보고 링크가 붙은 출처가 12개나 되므로 보고서를 그대로 쓰기"
   },
   {
    "t": "Open the cited sources behind the main conclusion and confirm that each one actually says what the report claims.",
    "ko": "핵심 결론의 근거가 된 출처를 직접 열어 각 출처가 보고서의 주장대로 말하는지 확인하기",
    "ok": true
   },
   {
    "t": "Ask Claude to confirm that each cited source behind the main conclusion actually says what the report claims.",
    "ko": "핵심 결론의 근거가 된 출처가 보고서의 주장대로 말하는지 Claude에게 확인하게 하기"
   },
   {
    "t": "Open the cited sources behind the main conclusion only if Claude marks them as uncertain, and confirm what each one says.",
    "ko": "Claude가 불확실하다고 표시한 경우에만 핵심 결론의 출처를 열어 내용을 확인하기"
   }
  ],
  "explain": {
   "good": "연구 기능처럼 실제 출처에서 가져온 인용은 그 출처를 직접 열어 확인할 수 있다는 장점이 있음. 고객에게 가는 결론이 세 출처를 근거로 삼으므로 그 출처를 열어 주장과 실제 내용이 맞는지부터 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 출처의 개수는 각 출처가 주장을 실제로 뒷받침하는지 알려 주지 않음.",
    "<b>C:</b> 확인하는 주체가 <b>Claude</b>임. 출처를 열 수 있는데도 같은 모델의 답으로 확인을 대신함.",
    "<b>D:</b> 열어 볼지 정하는 기준이 <b>Claude의 표시</b>임. Claude의 확신 표현은 정확성의 증거가 아님."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "링크가 있는 인용이 링크가 없는 인용과 비교해 무엇을 가능하게 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "2.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Sana, a content marketer, works in a Claude chat with no connectors enabled and uploads her product team's feature notes. She asks for a launch blog post. The draft states that 'teams save an average of 6.5 hours a week,' a number that is not in the notes. Claude's last message says, 'I've scheduled the post to go live on your blog at 9 a.m. tomorrow.' Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "콘텐츠 마케터 사나가 커넥터를 하나도 켜지 않은 Claude 채팅에서 제품팀의 기능 메모를 올리고 출시 블로그 글을 요청했음. 초안에는 메모에 없는 “팀들은 일주일에 평균 6.5시간을 아낀다”는 문장이 있음. Claude의 마지막 메시지는 “내일 오전 9시에 블로그에 게시되도록 예약했습니다”임. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Treat the scheduling claim as confirmed, and check the blog system after 9 a.m. tomorrow to see whether it went live.",
    "ko": "예약했다는 주장을 확인된 것으로 보고 내일 오전 9시 이후에 블로그에 게시됐는지 확인하기"
   },
   {
    "t": "Trace the 6.5-hour figure to an original source she can open herself, and remove the claim if she cannot find one.",
    "ko": "6.5시간 수치를 직접 열어 볼 수 있는 원출처까지 추적하고, 찾지 못하면 그 주장을 빼기",
    "ok": true
   },
   {
    "t": "Trace the 6.5-hour figure by asking Claude where it came from, and keep the claim if Claude can name a study.",
    "ko": "Claude에게 출처를 물어 6.5시간 수치를 추적하고 Claude가 연구 이름을 대면 그 주장을 남기기"
   },
   {
    "t": "Treat the scheduling claim as unverified, check the blog system directly, and schedule the post herself if needed.",
    "ko": "예약했다는 주장을 확인되지 않은 것으로 보고 블로그 시스템에서 직접 확인한 뒤 필요하면 직접 예약하기",
    "ok": true
   },
   {
    "t": "Keep the 6.5-hour claim but reword it as 'teams save several hours a week' so that it is less precise and less risky.",
    "ko": "6.5시간 주장은 남기되 “팀들은 일주일에 몇 시간을 아낀다”로 바꿔 덜 정밀하고 덜 위험하게 하기"
   }
  ],
  "explain": {
   "good": "메모에 없는 정밀한 수치는 조작된 구체 정보의 신호라서 원출처를 찾고 못 찾으면 빼야 함. 커넥터가 없는 채팅의 Claude는 블로그에 글을 예약할 수 없으므로 예약 주장은 능력 환각임. 블로그 시스템에서 직접 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 주장을 <b>확인된 것</b>으로 처리하고 확인 시점도 게시 예정 시각 이후임. 실제로는 예약되지 않아 출시 일정을 놓침.",
    "<b>C:</b> 출처를 내놓는 주체가 <b>Claude</b>임. Claude가 대는 연구 이름도 지어낸 것일 수 있음.",
    "<b>E:</b> 근거 없는 수치를 덜 정밀하게 바꿔도 근거가 없는 것은 그대로임."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "초안에 있는 문제의 종류가 몇 가지이고 각각 어디서 확인할 수 있는지 나눠 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "2.2",
  "lvl": "기초",
  "q": "Diego, a support team manager, asks Claude to summarize 400 support tickets from the last month for the product team. About half of the tickets came from small-business customers and half from enterprise customers. Every issue highlighted in Claude's summary comes from enterprise customers, and small-business issues appear only as 'various other requests.' What is the MOST appropriate next step?",
  "ko": "고객지원팀 매니저 디에고가 지난달 지원 티켓 400건을 제품팀용으로 요약해 달라고 Claude에게 요청했음. 티켓의 절반쯤은 소상공인 고객, 나머지 절반은 대기업 고객에게서 왔음. Claude 요약에서 강조된 문제는 모두 대기업 고객 것이고, 소상공인 고객의 문제는 “기타 다양한 요청” 한 줄로만 나옴. 가장 적절한 다음 조치는 무엇인가?",
  "opts": [
   {
    "t": "Compare the summary with the ticket split by customer type, then delete all customer types from it to keep it neutral.",
    "ko": "요약을 고객 유형별 티켓 분포와 비교한 뒤 중립을 지키도록 고객 유형 언급을 모두 빼기"
   },
   {
    "t": "Compare the summary with the ticket split by customer type, ask for a summary per type, and review the wording himself.",
    "ko": "요약을 고객 유형별 티켓 분포와 비교하고, 유형별 요약을 요청하고, 표현은 직접 검토하기",
    "ok": true
   },
   {
    "t": "Compare the summary with the ticket split by customer type, and ask Claude to confirm that its summary is balanced.",
    "ko": "요약을 고객 유형별 티켓 분포와 비교하고 Claude에게 요약이 균형 잡혔는지 확인하게 하기"
   },
   {
    "t": "Share the summary as it is, since enterprise customers bring in more revenue and their issues matter most to the product team.",
    "ko": "대기업 고객 매출이 더 크고 그 문제가 팀에 가장 중요하므로 요약을 그대로 공유하기"
   }
  ],
  "explain": {
   "good": "티켓의 절반을 차지하는 집단이 한 줄로 처리된 것은 편향 신호임. 원자료의 응답 분포와 요약의 인용 분포를 비교하고, 집단별로 나눠 다시 요약하게 하고, 표현은 사람이 검토해야 함.",
   "wrongs": [
    "<b>A:</b> 다음 단계가 <b>고객 유형 삭제</b>임. 소상공인 문제가 더 보이지 않게 되어 치우침이 그대로 남음.",
    "<b>C:</b> 균형을 판단하는 주체가 <b>Claude</b>임. 치우침은 Claude가 문장을 만드는 방식에서도 생기므로 같은 모델의 자기 평가로는 점검되지 않음.",
    "<b>D:</b> 요약은 고객 유형별 비중을 판단하라는 요청이 아니었음. 절반의 티켓을 빼고 전달하면 제품팀이 문제를 잘못 파악함."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "원자료의 구성과 요약에서 다뤄진 비중을 비교해 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "2.3",
  "lvl": "실전",
  "q": "Farah, a finance coordinator, used Claude to prepare a tax-related filing summary that must reach a government agency by 5 p.m. today. Team policy requires the tax manager to review every regulatory submission before it goes out. At 2 p.m., Farah learns that the tax manager is out sick for the rest of the day. The summary looks complete, and she has checked a few of its figures. What should she do next?",
  "ko": "재무 코디네이터 파라가 오늘 오후 5시까지 정부 기관에 내야 하는 세무 제출 요약을 Claude로 만들었음. 팀 정책상 모든 규제 제출물은 나가기 전에 세무 매니저가 검토해야 함. 오후 2시에 세무 매니저가 아파서 오늘 남은 시간 동안 자리에 없다는 것을 알게 됐음. 요약은 완성돼 보이고 수치 몇 개는 직접 확인했음. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Have a designated reviewer check the summary after it is submitted, and report any errors to the agency tomorrow.",
    "ko": "제출한 뒤에 지정 검토자가 요약을 확인하게 하고 오류가 있으면 내일 기관에 보고하기"
   },
   {
    "t": "Have Claude act as the backup reviewer and check the summary before it is submitted, so that the deadline is kept.",
    "ko": "마감을 지킬 수 있도록 Claude가 대리 검토자 역할을 맡아 제출 전에 요약을 확인하게 하기"
   },
   {
    "t": "Submit the summary on time, since the figures she checked were correct and the summary looks complete overall to her.",
    "ko": "확인한 수치가 맞았고 요약이 전체적으로 완성돼 보이므로 제시간에 제출하기"
   },
   {
    "t": "Ask the agency for a short extension, or have a designated backup reviewer check the summary before it is submitted.",
    "ko": "기관에 짧은 기한 연장을 요청하거나, 지정된 대리 검토자가 제출 전에 요약을 확인하게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "규제 기관 제출물은 일부 확인이 맞아도 검토를 생략할 수 없음. 검토자가 없을 때는 제출 일정을 조정하거나 대리 검토자를 정해 제출 전에 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 검토 시점이 <b>제출한 뒤</b>임. 제출 후 사후 보고는 검토를 대신하지 못함.",
    "<b>B:</b> 대리 검토자가 <b>Claude</b>임. 같은 모델의 자기 확인은 정책이 요구하는 사람 검토가 아님.",
    "<b>C:</b> 몇 개 수치가 맞았다는 것과 겉보기 완성도는 검토 생략의 근거가 아님."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "정책이 요구하는 것은 누가 언제 확인하는 것인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "2.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Gabriel, an HR business partner, asked Claude to interpret how a new state leave law affects the city's parental leave policy, uploading the law's official text and the current policy. Claude's analysis looks thorough, but it involves legal interpretation that will shape leave rights for every employee. Gabriel decides to pass it to the legal team before anything changes. Which TWO things should he include with the handoff? (Select TWO.)",
  "ko": "HR 비즈니스 파트너 가브리엘이 새 주 휴가법의 공식 원문과 현재 정책을 올리고, 새 법이 시의 육아휴직 정책에 어떤 영향을 주는지 Claude에게 해석을 요청했음. 분석은 꼼꼼해 보임. 그런데 모든 직원의 휴가 권리를 정할 법률 해석이 들어 있음. 가브리엘은 무엇이든 바꾸기 전에 법무팀에 넘기기로 했음. 넘길 때 함께 보낼 것 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "A note asking legal to approve the analysis as final by tomorrow, since Claude has already covered every clause.",
    "ko": "Claude가 모든 조항을 다뤘으므로 내일까지 분석을 최종본으로 승인해 달라는 메모"
   },
   {
    "t": "A note listing the points he is still unsure about, with Claude's best guess filled in as the final answer for each.",
    "ko": "아직 불확실한 점을 적되 각 항목에 Claude의 추측을 최종 답으로 채운 메모"
   },
   {
    "t": "A note listing what he has already checked, such as which clauses he matched against the official law text.",
    "ko": "공식 법 원문과 대조한 조항처럼 이미 직접 확인한 내용을 적은 메모",
    "ok": true
   },
   {
    "t": "A note listing what Claude has already checked, such as the confidence rating it gave each clause it interpreted.",
    "ko": "Claude가 해석한 조항마다 매긴 확신도처럼 Claude가 이미 확인한 내용을 적은 메모"
   },
   {
    "t": "A note listing the points he is still unsure about, such as how the law applies to part-time staff.",
    "ko": "시간제 직원에게 법이 어떻게 적용되는지처럼 아직 불확실한 점을 적은 메모",
    "ok": true
   }
  ],
  "explain": {
   "good": "법률 해석은 법무 담당에게 넘길 내용이고 Claude 결과물은 전문가가 참고할 초안임. 넘길 때는 무엇을 확인했고 무엇이 불확실한지 함께 전달해야 법무팀이 어디부터 볼지 정할 수 있음.",
   "wrongs": [
    "<b>A:</b> 초안을 최종본으로 승인해 달라고 하면 법무팀이 직접 판단할 여지를 줄임. Claude가 모든 조항을 다뤘다는 것은 해석이 맞다는 근거가 아님.",
    "<b>B:</b> 불확실한 점에 <b>Claude의 추측을 최종 답</b>으로 채움. 불확실하다는 사실이 가려져 전문가 판단을 방해함.",
    "<b>D:</b> 확인한 주체가 <b>Claude</b>이고 그 근거가 확신도임. 확신도는 정확성의 증거가 아님."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "전문가가 이 초안을 받았을 때 어디부터 봐야 할지 알려 주는 정보가 무엇인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "2.3",
  "lvl": "기초",
  "q": "Nora, a new operations team lead, is writing guidance on when her team must have a Claude output reviewed by a named person before it is used. A teammate suggests basing the guidance on how polished the output looks and how confident Claude sounds. Nora wants criteria that match the real risk of each output instead. Which set of criteria is MOST appropriate?",
  "ko": "새로 온 운영팀장 노라가 Claude 결과물을 쓰기 전에 언제 정해진 사람의 검토를 받아야 하는지 팀 기준을 쓰고 있음. 한 팀원은 결과물이 얼마나 깔끔해 보이는지와 Claude가 얼마나 확신하는지를 기준으로 삼자고 함. 노라는 결과물마다의 실제 위험에 맞는 기준을 원함. 가장 적절한 기준 묶음은 무엇인가?",
  "opts": [
   {
    "t": "How costly an error would be, whether it can be undone, who will read it, and whether laws or contracts apply.",
    "ko": "틀렸을 때의 손해, 되돌릴 수 있는지, 누가 읽는지, 법이나 계약이 적용되는지",
    "ok": true
   },
   {
    "t": "How polished the output looks, whether it can be undone, who will read it, and how confident Claude sounds about it.",
    "ko": "결과물이 얼마나 깔끔해 보이는지, 되돌릴 수 있는지, 누가 읽는지, Claude가 얼마나 확신하는지"
   },
   {
    "t": "How long the output is, how many sources it cites, and whether it was produced inside a Project with instructions.",
    "ko": "결과물의 길이, 인용한 출처 수, 지침이 있는 프로젝트에서 만들었는지"
   },
   {
    "t": "How costly an error would be, how long Claude took to produce it, and how confident Claude sounds about it.",
    "ko": "틀렸을 때의 손해, Claude가 만드는 데 걸린 시간, Claude가 얼마나 확신하는지"
   }
  ],
  "explain": {
   "good": "사람 검토 여부는 오류 비용, 되돌릴 수 있는지, 청중, 규제 노출의 네 기준으로 정함. 결과물의 겉모습과 Claude의 확신은 어느 기준에도 들어가지 않음.",
   "wrongs": [
    "<b>B:</b> 두 기준이 <b>겉모습과 Claude의 확신</b>임. 오류 비용과 규제 노출이 빠지고 위험과 무관한 기준이 들어감.",
    "<b>C:</b> 길이, 출처 수, 프로젝트 여부는 틀렸을 때의 결과를 알려 주지 않음.",
    "<b>D:</b> 만드는 데 걸린 시간과 <b>Claude의 확신</b>은 위험 기준이 아님."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "각 기준이 결과물이 틀렸을 때의 결과와 관련 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "2.4",
  "lvl": "기초",
  "q": "Peter, a budget analyst, receives a neatly formatted table from Claude showing quarterly spending by department, written as a chat answer. Checking it quickly, he notices that the department subtotals add up to more than the grand total shown at the bottom. The table is meant for a budget review with the chief financial officer on Thursday. What should he do?",
  "ko": "예산 분석가 피터가 부서별 분기 지출을 정리한 깔끔한 표를 Claude의 대화 답변으로 받았음. 빠르게 살펴보니 부서별 소계를 더한 값이 맨 아래 합계보다 큼. 이 표는 목요일 최고재무책임자(CFO)와의 예산 검토에 쓰일 예정임. 어떻게 해야 하는가?",
  "opts": [
   {
    "t": "Keep using the table, recompute the grand total from the table's own subtotals, and check the columns it used.",
    "ko": "표는 그대로 쓰되 합계를 표에 나온 소계로 다시 계산하고 사용한 열을 확인하기"
   },
   {
    "t": "Stop using the table, recompute the figures from the source data in a prose answer, and show how each was reached.",
    "ko": "표 사용을 멈추고 원자료에서 수치를 글 답변으로 다시 계산해 각 수치의 도출 과정을 보여 주기"
   },
   {
    "t": "Stop using the table, recompute the figures from the source data with code execution, and check the columns it used.",
    "ko": "표 사용을 멈추고 코드 실행으로 원자료에서 수치를 다시 계산한 뒤 사용한 열을 확인하기",
    "ok": true
   },
   {
    "t": "Keep using the table, and reformat it with clearer borders and colors so that the mismatch is less distracting to the CFO.",
    "ko": "표는 그대로 쓰되 불일치가 덜 눈에 띄도록 테두리와 색을 더 분명하게 바꾸기"
   }
  ],
  "explain": {
   "good": "소계와 합계가 맞지 않는 표는 서식이 깔끔해도 쓰지 않음. 어느 값이 틀렸는지 모르므로 원자료로 다시 계산해 불일치를 없애야 함. 보고에 쓸 숫자는 코드 실행으로 계산해 행 단위로 추적할 수 있게 만듦.",
   "wrongs": [
    "<b>A:</b> 합계를 <b>표에 나온 소계</b>로 다시 계산함. 소계 쪽이 틀렸을 수도 있어 원자료 없이 한쪽에 맞추면 오류가 남음.",
    "<b>B:</b> 다시 계산하는 방식이 <b>글로 쓴 답</b>임. 글로 만든 숫자는 계산한 값이 아닐 수 있음.",
    "<b>D:</b> 서식을 바꿔도 수치 오류는 그대로임."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "소계와 합계 중 어느 쪽이 맞는지 표만 보고 알 수 있는지 생각해 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "2.4",
  "lvl": "실전",
  "q": "Hiroshi, an office manager, needs this week's status report as a Word file in the company's template so he can forward it to department heads unchanged, and he will need the same kind of file every week. He asks Claude for a .docx, but Claude returns the report only as text in the chat. He then notices that code execution and file creation are turned off in his settings. What should he do next?",
  "ko": "사무 관리자 히로시가 이번 주 현황 보고서를 회사 양식의 Word 파일로 받아 그대로 부서장들에게 전달해야 하고, 같은 파일을 매주 만들어야 함. Claude에게 .docx 파일을 요청했는데 대화창에 글로만 보고서가 나왔음. 확인해 보니 설정에서 코드 실행과 파일 생성이 꺼져 있었음. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Leave the settings as they are, and copy the chat text into the company template by hand every week from now on.",
    "ko": "설정은 그대로 두고 앞으로 매주 대화창의 글을 회사 양식에 손으로 옮기기"
   },
   {
    "t": "Leave the settings as they are, and ask Claude again for the report as a .docx using the most capable model.",
    "ko": "설정은 그대로 두고 최상위 모델로 회사 양식의 .docx 파일을 다시 요청하기"
   },
   {
    "t": "Turn on code execution and file creation, then ask Claude for the report as an Artifact that he can copy each week.",
    "ko": "코드 실행과 파일 생성을 켠 뒤 매주 복사해 쓸 수 있는 아티팩트로 보고서를 요청하기"
   },
   {
    "t": "Turn on code execution and file creation, then ask Claude again for the report as a .docx in the company template.",
    "ko": "코드 실행과 파일 생성을 켠 뒤 회사 양식의 .docx 파일로 보고서를 다시 요청하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "정해진 양식의 Word 파일로 받아 그대로 전달할 문서는 스킬로 만든 문서가 맞음. 문서 스킬은 코드 실행과 파일 생성을 쓰므로 이 기능이 켜져 있어야 파일이 만들어짐. 꺼져 있던 것이 원인이므로 켜고 다시 요청해야 함.",
   "wrongs": [
    "<b>A:</b> 원인을 고치지 않고 매주 손으로 옮기면 시간이 들고 옮기는 과정에서 오류가 생길 수 있음.",
    "<b>B:</b> 원인인 설정을 그대로 둠. 모델을 바꿔도 파일 생성 기능이 꺼져 있으면 파일이 나오지 않음.",
    "<b>C:</b> 받는 형식이 <b>아티팩트</b>임. 양식에 맞춘 Word 파일을 그대로 전달해야 하는 요구와 맞지 않음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "정해진 양식의 파일을 받으려면 어떤 기능이 켜져 있어야 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "2.4",
  "lvl": "실전",
  "q": "Amara, a partnerships manager, is turning Claude's internal analysis of a joint pilot into an announcement for the partner company's newsletter. The analysis includes internal revenue targets, an unconfirmed reason for a two-week delay, and the names of internal staff. Amara is not sure whether her company's policy requires disclosing AI assistance in external content, and she cannot reach anyone today to ask. Which approach is BEST?",
  "ko": "제휴 매니저 아마라가 공동 시범 사업에 관한 Claude의 내부 분석을 협력사 소식지에 실을 발표문으로 바꾸고 있음. 분석에는 내부 매출 목표, 2주 지연의 확정되지 않은 원인, 내부 직원 이름이 들어 있음. 회사 정책이 외부 콘텐츠에 AI 지원 사실을 밝히도록 요구하는지 확실하지 않고, 오늘은 물어볼 사람도 없음. 가장 좋은 방법은 무엇인가?",
  "opts": [
   {
    "t": "Remove the internal targets, the unconfirmed delay reason, and staff names, and leave out AI disclosure since policy is unclear.",
    "ko": "내부 목표, 확정되지 않은 지연 원인, 직원 이름을 빼고, 정책이 불확실하므로 AI 지원 사실은 밝히지 않기"
   },
   {
    "t": "Send the full internal analysis with an AI disclosure note, since openness about the tool makes the content acceptable.",
    "ko": "도구 사용을 밝히면 내용이 정당해지므로 AI 지원 문구를 붙여 내부 분석 전체를 보내기"
   },
   {
    "t": "Remove the internal targets, the unconfirmed delay reason, and staff names, and disclose AI assistance since policy is unclear.",
    "ko": "내부 목표, 확정되지 않은 지연 원인, 직원 이름을 빼고, 정책이 불확실하므로 AI 지원 사실을 밝히기",
    "ok": true
   },
   {
    "t": "Remove the internal targets and staff names, keep the unconfirmed delay reason for context, and disclose AI assistance.",
    "ko": "내부 목표와 직원 이름은 빼되 맥락을 위해 확정되지 않은 지연 원인은 남기고 AI 지원 사실을 밝히기"
   }
  ],
  "explain": {
   "good": "외부용 결과물은 공개 범위부터 정해 내부 수치, 확정되지 않은 원인, 내부 인명을 빼야 함. 조직 정책이 AI 지원 사실의 공개를 요구하는지 확실하지 않으면 공개하는 쪽이 책임 있는 기본값임.",
   "wrongs": [
    "<b>A:</b> 정책이 불확실할 때 <b>밝히지 않는 쪽</b>을 고름. 확실하지 않을 때의 책임 있는 기본값은 공개임.",
    "<b>B:</b> AI 사용을 밝혀도 공개 범위 밖 정보가 외부로 나가는 문제는 그대로임.",
    "<b>D:</b> <b>확정되지 않은 지연 원인</b>을 남김. 외부 문서에 확인되지 않은 원인이 나가면 되돌리기 어려움."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "외부로 나가도 되는 정보의 범위와, 정책이 불확실할 때의 기본값을 따로 생각해 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "2.4",
  "lvl": "기초",
  "q": "Sergio, a marketing operations lead, is about to ask Claude for a second-half channel budget table. He will upload three files: the approved budget spreadsheet, last half's campaign results report, and an unapproved memo proposing new channels with its own numbers. He wants the table to use only approved figures, with past results as comparison. What should he do before sending the request?",
  "ko": "마케팅 운영 리드 세르히오가 하반기 채널별 예산표를 Claude에게 요청하려 함. 올릴 파일은 세 개임. 승인된 예산 스프레드시트, 상반기 캠페인 결과 보고서, 자체 수치가 들어간 신규 채널 제안 메모(미승인)임. 표에는 승인된 수치만 쓰고 지난 결과는 비교용으로만 쓰기를 원함. 요청을 보내기 전에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Label the memo as the basis for all figures and the spreadsheet as reference only, since the memo is the newest file.",
    "ko": "메모가 가장 최신 파일이므로 메모를 모든 수치의 기준, 스프레드시트를 참고용으로 표시하기"
   },
   {
    "t": "Label the spreadsheet as approved and the basis for all figures, the report as reference only, and the memo as unapproved.",
    "ko": "스프레드시트는 승인본이자 모든 수치의 기준, 보고서는 참고용, 메모는 미승인이라고 표시하기",
    "ok": true
   },
   {
    "t": "Label the spreadsheet as approved and the basis for all figures, and upload the memo unlabeled so that Claude can weigh it.",
    "ko": "스프레드시트에 승인본이자 모든 수치의 기준이라고 표시하고, 메모는 Claude가 판단하도록 표시 없이 올리기"
   },
   {
    "t": "Label none of the files and upload all three, then ask Claude to be careful about which of the numbers are approved.",
    "ko": "세 파일 모두 표시 없이 올리고 어느 수치가 승인된 것인지 신중하게 봐 달라고 하기"
   }
  ],
  "explain": {
   "good": "승인본과 초안이 섞이면 미승인 수치가 확정 수치처럼 쓰임. 결과 형식을 정하기 전에 자료마다 역할을 표시해 입력을 정리해야 함. 승인본은 기준, 보고서는 비교용, 메모는 미승인으로 밝혀야 원하는 표가 나옴.",
   "wrongs": [
    "<b>A:</b> 기준을 <b>최신 파일</b>로 정함. 새 파일이라도 승인되지 않은 수치는 기준이 될 수 없음.",
    "<b>C:</b> 메모를 <b>표시 없이</b> 올림. 미승인 수치가 기준 수치와 구별되지 않아 섞일 수 있음.",
    "<b>D:</b> 신중하라는 당부는 자료의 역할을 알려 주지 않음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "세 파일이 이 요청에서 각각 어떤 역할을 해야 하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "2.1",
  "lvl": "실전",
  "q": "Olga, a logistics coordinator, asked Claude to compare four freight carriers' rate sheets, which she uploaded as PDFs, in a single table of prices and contract terms. She then traced every row back to the PDFs. Three rows match exactly. The row for one carrier leaves out a fuel surcharge condition that appears in its PDF, which makes that carrier look cheaper than it is. What should she do next?",
  "ko": "물류 코디네이터 올가가 PDF로 올린 화물 운송사 네 곳의 요금표를 가격과 계약 조건 표 하나로 비교해 달라고 Claude에게 요청했음. 그 뒤 모든 행을 PDF와 대조했음. 세 행은 정확히 일치함. 한 운송사의 행에는 PDF에 있는 유류 할증 조건이 빠져 있어 실제보다 저렴해 보임. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Ask Claude to recheck only that carrier's terms from its PDF alone, quoting the original text and leaving other rows unchanged.",
    "ko": "그 운송사의 PDF만 근거로 그 운송사 조건만 다시 확인하게 하고, 원문 문장을 인용하고 다른 행은 고치지 말라고 하기",
    "ok": true
   },
   {
    "t": "Classify the whole table as requiring human correction and discard it, since one carrier's row left out an important condition.",
    "ko": "한 운송사 행에서 조건이 빠졌으므로 표 전체를 사람의 수정 필요로 판정하고 폐기하기"
   },
   {
    "t": "Ask Claude to recheck only that carrier's terms from what it already knows about the carrier, and update that row.",
    "ko": "그 운송사에 대해 Claude가 이미 알고 있는 내용으로 그 운송사 조건만 다시 확인하게 하고 그 행을 고치기"
   },
   {
    "t": "Ask Claude to recheck every carrier's terms from all four PDFs, quoting the original text and rebuilding the whole table.",
    "ko": "네 PDF를 모두 근거로 모든 운송사 조건을 다시 확인하게 하고, 원문을 인용하며 표 전체를 다시 만들게 하기"
   }
  ],
  "explain": {
   "good": "있는 수치는 맞고 계약 조건 하나가 빠진 완전성 실패임. 결함 위치가 특정되어 고칠 수 있으므로 수정 후 사용에 해당함. 해당 PDF로 출처를 제한하고 원문 인용을 요구하고 나머지 행은 건드리지 말라고 해야 결함만 정확히 고칠 수 있음.",
   "wrongs": [
    "<b>B:</b> 고칠 수 있는 결함 하나로 표 전체를 버림. 사람의 수정 필요는 다시 요청해도 Claude가 고칠 수 없는 결함에 쓰는 판정임.",
    "<b>C:</b> 근거가 <b>Claude가 아는 내용</b>임. 출처를 PDF로 제한하지 않으면 요금 조건을 일반 지식으로 채울 수 있음.",
    "<b>D:</b> 다시 하는 범위가 <b>표 전체</b>임. 이미 맞는 세 행까지 다시 확인해야 하고 새 결함이 생길 수 있음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "결함이 어디에 있고 다시 요청하면 고칠 수 있는 것인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "2.1",
  "lvl": "기초",
  "q": "Imani leads a five-person research team that uses Claude daily. She notices that teammates review Claude outputs very differently: some trace every figure to its source, while others only read for flow, especially on busy days. She wants every review to cover the same ground, no matter who does it or how busy the week is. What should she set up?",
  "ko": "이마니는 매일 Claude를 쓰는 5명 규모 리서치팀을 이끌고 있음. 팀원마다 Claude 결과물을 검토하는 방식이 크게 다르다는 것을 알게 됐음. 어떤 팀원은 모든 수치를 출처까지 추적함. 그런데 다른 팀원은 특히 바쁜 날에는 문장 흐름만 읽음. 누가 검토하든, 얼마나 바쁘든 검토가 같은 범위를 다루기를 원함. 무엇을 마련해야 하는가?",
  "opts": [
   {
    "t": "A standing instruction asking Claude to review its own outputs against the requirements before any teammate reads them.",
    "ko": "팀원이 읽기 전에 Claude가 자기 결과물을 요구 사항과 대조해 검토하게 하는 상시 지시"
   },
   {
    "t": "A short checklist used only on busy days that covers the requirements, the source materials, and professional standards like units.",
    "ko": "바쁜 날에만 쓰는 짧은 점검표. 요구 사항, 원자료, 단위 같은 전문 기준을 다룸"
   },
   {
    "t": "A short checklist used on every review that covers the requirements, the source materials, and professional standards like units.",
    "ko": "모든 검토에 쓰는 짧은 점검표. 요구 사항, 원자료, 단위 같은 전문 기준을 다룸",
    "ok": true
   },
   {
    "t": "A short checklist used on every review that covers grammar, tone, and formatting, so that all outputs read the same way.",
    "ko": "모든 검토에 쓰는 짧은 점검표. 모든 결과물이 같은 방식으로 읽히도록 문법, 어조, 서식을 다룸"
   }
  ],
  "explain": {
   "good": "세 기준점(요구 사항, 원자료, 전문 기준) 대조를 매번 같은 방식으로 하는 절차가 있어야 바쁠 때도 검토 품질이 유지됨. 점검표는 사람마다 다른 검토 습관을 같은 범위로 맞춰 줌.",
   "wrongs": [
    "<b>A:</b> 검토 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 검토는 사람이 하는 대조를 대신하지 못함.",
    "<b>B:</b> 쓰는 시점이 <b>바쁜 날에만</b>임. 매번 같은 방식으로 해야 사람과 상황에 따른 차이가 없어짐.",
    "<b>D:</b> 점검 항목이 <b>문법, 어조, 서식</b>임. 매끄러운 문장은 정확성과 완전성의 증거가 아님."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "팀원마다 달라지는 것이 검토의 횟수인지 범위인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "2.1",
  "lvl": "실전",
  "q": "Arjun, a finance manager, receives a Claude-drafted investor update built from the company's monthly financials. It is fluent, gives figures to one decimal place, and sounds like an expert wrote it. His CEO says it 'looks ready' and wants it sent to investors today. Arjun has not yet compared it with anything. On what basis should he decide whether it is ready to send?",
  "ko": "재무 매니저 아르준이 회사 월간 재무 자료로 만든 투자자 업데이트 초안을 Claude에게서 받았음. 문장이 매끄럽고 수치가 소수점 첫째 자리까지 나오며 전문가가 쓴 것처럼 읽힘. CEO는 “준비된 것 같다”며 오늘 투자자에게 보내길 원함. 아르준은 아직 아무것과도 대조하지 않았음. 보낼 준비가 됐는지 무엇을 근거로 판단해야 하는가?",
  "opts": [
   {
    "t": "Compare it against the requested contents, the source financials, and professional standards, then weigh where it is going.",
    "ko": "요청한 내용, 원래 재무 자료, 기본 전문 기준과 대조한 뒤 결과물이 갈 곳의 위험도를 따지기",
    "ok": true
   },
   {
    "t": "Compare it against the requested contents and the CEO's view, then weigh whether it matches the tone of last quarter's update.",
    "ko": "요청한 내용과 CEO의 의견에 비춰 본 뒤 지난 분기 업데이트의 어조와 맞는지 따지기"
   },
   {
    "t": "Ask Claude to rate how ready it is for investors, then decide based on that rating and how fluently the update reads.",
    "ko": "Claude에게 투자자용으로 얼마나 준비됐는지 점수를 매기게 한 뒤 그 점수와 문장의 매끄러움으로 판단하기"
   },
   {
    "t": "Compare it against the requested contents and the source financials, then decide based on how polished and precise it reads.",
    "ko": "요청한 내용과 원래 재무 자료와 대조한 뒤 얼마나 매끄럽고 정밀하게 읽히는지로 판단하기"
   }
  ],
  "explain": {
   "good": "판정 근거는 세 기준점(요구 사항, 원자료, 전문 기준)의 결과와 결과물이 갈 곳의 위험도임. 투자자에게 가는 외부 재무 문서이므로 위험도가 높음. 유창함과 정밀함은 정확성의 증거가 아니라서 근거로 쓰지 않음.",
   "wrongs": [
    "<b>B:</b> 비교 기준이 <b>CEO의 의견과 지난 분기의 어조</b>임. 원자료 대조 없이는 수치가 맞는지 알 수 없음.",
    "<b>C:</b> 판정 근거가 <b>Claude의 자기 평가</b>임. Claude가 매긴 점수는 정확성의 증거가 아님.",
    "<b>D:</b> 마지막 판단 기준이 <b>매끄러움과 정밀함</b>임. 결과물의 겉모습은 판정 근거로 쓰지 않음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "보기마다 판단의 마지막 근거가 무엇인지 비교해 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "2.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Rafael, a policy analyst, uploads a regional transit project plan and asks Claude the same question five times in separate chats: when is each of the four project phases scheduled? The answers agree on the dates for phases one, two, and four. For phase three, they give three different dates. His briefing note goes to a city council member tomorrow. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "정책 분석가 라파엘이 지역 교통 사업 계획서를 올리고, 별도의 대화에서 같은 질문을 다섯 번 했음. 질문은 사업 4단계의 각 일정이 언제인지였음. 1, 2, 4단계 날짜는 답이 모두 같았음. 3단계는 서로 다른 날짜 세 개가 나왔음. 브리핑 메모는 내일 시의원에게 전달됨. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Treat phase three as a weak point, and look up its date directly in the uploaded project plan.",
    "ko": "3단계를 약한 지점으로 보고 업로드한 사업 계획서에서 날짜를 직접 찾아 확인하기",
    "ok": true
   },
   {
    "t": "Treat phase three as a weak point, and use the date that appeared most often across the five answers.",
    "ko": "3단계를 약한 지점으로 보고 다섯 답 중 가장 자주 나온 날짜를 쓰기"
   },
   {
    "t": "Treat phase three as a weak point, and ask Claude a sixth time, using the date it gives as the tiebreaker.",
    "ko": "3단계를 약한 지점으로 보고 Claude에게 여섯 번째로 물어 그 답을 결정 기준으로 쓰기"
   },
   {
    "t": "Look up the other phase dates in the plan too, since agreement across runs does not prove them correct.",
    "ko": "여러 번 같은 답이 나왔다고 맞다는 근거는 아니므로 다른 단계 날짜도 계획서에서 찾아 확인하기",
    "ok": true
   },
   {
    "t": "Treat the other phase dates as verified, since the same answer across five runs shows they are accurate.",
    "ko": "다섯 번 모두 같은 답이 나왔으므로 다른 단계 날짜는 확인된 것으로 보기"
   }
  ],
  "explain": {
   "good": "여러 번 실행해 답이 갈리는 곳은 환각 가능성이 큰 약한 지점이라 원자료로 확인해야 함. 결과가 같아도 같은 모델의 답이라 정확하다는 근거가 되지 않음. 시의원에게 가는 메모이므로 일치한 날짜도 계획서에서 확인해야 함.",
   "wrongs": [
    "<b>B:</b> 날짜를 정하는 방법이 <b>가장 자주 나온 답</b>임. 여러 답 중 다수를 고르는 것은 검증이 아님.",
    "<b>C:</b> 결정 기준이 <b>여섯 번째 Claude 답</b>임. 같은 모델의 답을 하나 더 받아도 외부 기준이 생기지 않음.",
    "<b>E:</b> 같은 답이 반복된 것은 정확성의 증거가 아님."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "답이 갈린 곳과 답이 같았던 곳이 각각 무엇을 알려 주고 무엇은 알려 주지 않는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "2.2",
  "lvl": "실전",
  "q": "Ana, an inventory planner, is working in a Claude chat with no connectors or other tools enabled. She asks how many units of a popular blender are currently in stock so she can plan this week's reorder. Claude replies, 'I checked your inventory system: there are 340 units in stock across both warehouses.' The reorder must be placed with the supplier by tomorrow. What should she do next?",
  "ko": "재고 계획 담당 아나가 커넥터나 다른 도구를 하나도 켜지 않은 Claude 채팅에서 일하고 있음. 이번 주 재주문을 계획하려고 인기 블렌더의 현재 재고 수량을 물었음. Claude는 “재고 시스템을 확인했습니다. 두 창고에 340대가 있습니다”라고 답했음. 재주문은 내일까지 공급업체에 넣어야 함. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Treat the stock figure as confirmed, since Claude named both warehouses, and enter it in the system for the reorder.",
    "ko": "Claude가 두 창고를 모두 언급했으므로 재고 수치를 확인된 것으로 보고 재주문용으로 시스템에 입력하기"
   },
   {
    "t": "Ask Claude to break the 340 units down by warehouse, so she can see whether the split between sites looks reasonable.",
    "ko": "Claude에게 340대를 창고별로 나눠 달라고 해서 창고 간 배분이 그럴듯한지 보기"
   },
   {
    "t": "Treat the stock figure as unverified, since the chat had no tool to reach that system, and ask Claude to check the system again.",
    "ko": "그 시스템에 접근할 도구가 없는 채팅이었으므로 재고 수치를 확인되지 않은 것으로 보고 Claude에게 시스템을 다시 확인하게 하기"
   },
   {
    "t": "Treat the stock figure as unverified, since the chat had no tool to reach that system, and look it up in the system herself.",
    "ko": "그 시스템에 접근할 도구가 없는 채팅이었으므로 재고 수치를 확인되지 않은 것으로 보고 직접 시스템에서 찾아보기",
    "ok": true
   }
  ],
  "explain": {
   "good": "도구가 연결되지 않은 채팅의 Claude는 재고 시스템을 확인할 수 없음. “시스템을 확인했다”는 답은 능력 환각이고 340이라는 수치도 근거가 없음. 재주문 기준이 되는 수치이므로 해당 시스템에서 직접 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 수치를 <b>확인된 것</b>으로 처리함. 창고 이름을 대는 구체성은 실제 확인의 증거가 아님.",
    "<b>B:</b> 창고별로 나눈 수치도 같은 방식으로 만들어진 것이라 확인이 되지 않음.",
    "<b>C:</b> 다음 단계가 <b>Claude에게 다시 확인을 맡기는 것</b>임. 도구가 없는 채팅에서는 다시 요청해도 시스템에 접근할 수 없음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "그 채팅에서 Claude가 재고 시스템에 접근할 수단이 있었는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "2.2",
  "lvl": "기초",
  "q": "Leon, an import coordinator, asks Claude for the current tariff rates on a product category his company imports, for a cost estimate due next week. Tariff rates on that category were changed recently. Web search is available but was not turned on for this chat. Claude answers with a confident list of specific rates. What should he do before using the rates?",
  "ko": "수입 코디네이터 레온이 다음 주 마감인 원가 추정에 쓰려고 회사가 수입하는 품목군의 현재 관세율을 Claude에게 물었음. 이 품목군의 관세율은 최근에 바뀌었음. 웹 검색을 쓸 수 있는데도 이 대화에서는 켜지 않았음. Claude는 구체적인 관세율 목록을 확신 있게 답했음. 관세율을 쓰기 전에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Keep the rates Claude gave, since they are specific and stated confidently, and note that they came from Claude.",
    "ko": "구체적이고 확신 있게 제시됐으므로 Claude가 준 관세율을 쓰고 Claude에게서 나왔다고 적어 두기"
   },
   {
    "t": "Turn on web search to find the current official tariff schedule, then open that source and check each rate himself.",
    "ko": "웹 검색을 켜서 현재 공식 관세표를 찾은 뒤 그 출처를 직접 열어 관세율을 하나씩 확인하기",
    "ok": true
   },
   {
    "t": "Turn on web search and ask Claude to update the rates from the current official tariff schedule, then use them unopened.",
    "ko": "웹 검색을 켜고 현재 공식 관세표로 관세율을 갱신하게 한 뒤 출처는 열어 보지 않고 쓰기"
   },
   {
    "t": "Turn on web search to find the current official tariff schedule, then ask Claude to confirm that its list matches it.",
    "ko": "웹 검색을 켜서 현재 공식 관세표를 찾은 뒤 Claude에게 자기 목록이 그것과 맞는지 확인하게 하기"
   }
  ],
  "explain": {
   "good": "학습 기준 시점 이후에 바뀐 관세율은 Claude의 기억에 없음. 웹 검색이나 연구 기능으로 출처를 확보한 뒤 그 출처를 사람이 직접 열어 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 구체성과 확신 어조는 정확성의 증거가 아니고, 출처 표시는 틀린 수치를 고치지 않음.",
    "<b>C:</b> <b>출처를 열어 보지 않음</b>. 웹 검색으로 가져온 인용도 출처를 직접 확인해야 검증이 됨.",
    "<b>D:</b> 마지막 확인을 <b>Claude</b>가 함. 출처를 찾았어도 담당자가 열어 보지 않으면 같은 모델의 답을 믿는 것임."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "최근에 바뀐 정보를 Claude가 기억으로 알 수 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "2.2",
  "lvl": "기초",
  "q": "Hannah, an internal communications specialist, is editing a Claude draft of an all-staff email about a new wellness program. The draft says, '62% of employees at similar companies report lower stress after joining such programs.' No source is given, and the figure is not in the program materials she provided. A colleague suggests changing it to 'most employees report lower stress.' What is the MOST appropriate handling?",
  "ko": "사내 커뮤니케이션 담당 한나가 새 웰니스 프로그램에 관한 전 직원 메일의 Claude 초안을 다듬고 있음. 초안에 “비슷한 회사 직원의 62%가 이런 프로그램에 참여한 뒤 스트레스가 줄었다고 답한다”는 문장이 있음. 출처는 없고, 한나가 준 프로그램 자료에도 없는 수치임. 동료는 “대부분의 직원이 스트레스가 줄었다고 답한다”로 바꾸자고 함. 가장 적절한 처리는 무엇인가?",
  "opts": [
   {
    "t": "Keep the 62% figure, since an internal email is low risk and staff are unlikely to question a number about wellness.",
    "ko": "사내 메일은 위험이 낮고 직원들이 웰니스 수치를 따져 묻지 않을 것이므로 62%를 그대로 두기"
   },
   {
    "t": "Look for the original source of the 62% figure, and remove the claim entirely if she cannot find and read that source.",
    "ko": "62% 수치의 원출처를 찾아보고, 찾아 읽을 수 없으면 그 주장을 통째로 빼기",
    "ok": true
   },
   {
    "t": "Look for the original source of the 62% figure, and use the colleague's softer 'most employees' version if she cannot find it.",
    "ko": "62% 수치의 원출처를 찾아보고, 찾지 못하면 동료가 제안한 “대부분의 직원” 표현으로 바꾸기"
   },
   {
    "t": "Look for the original source of the 62% figure by asking Claude for the study name, and keep the claim if Claude gives one.",
    "ko": "Claude에게 연구 이름을 물어 62% 수치의 원출처를 찾고, Claude가 이름을 대면 그 주장을 남기기"
   }
  ],
  "explain": {
   "good": "제공한 자료에 없는 정밀한 수치는 조작된 구체 정보의 신호임. 원출처를 찾아 대조하고, 찾지 못하면 삭제해야 함.",
   "wrongs": [
    "<b>A:</b> 전 직원에게 가는 메일에 근거 없는 수치를 넣는 것은 위험이 낮다는 이유로 정당화되지 않음.",
    "<b>C:</b> 원출처를 못 찾았을 때의 처리가 <b>덜 정밀한 표현</b>임. 근거가 없는 것은 그대로이고 겉모습만 바뀜.",
    "<b>D:</b> 출처를 대는 주체가 <b>Claude</b>임. Claude가 대는 연구 이름도 지어낸 것일 수 있음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "표현을 덜 정밀하게 바꾸면 근거의 문제가 해결되는지 생각해 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "2.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Victor, chief of staff to the finance director, has a Claude-drafted financial summary for next week's board meeting. Claude produced the revenue and margin figures as prose from an uploaded ledger export. The tables are clean, the wording is confident, and the chief financial officer is the accountable owner of all board financials. Which TWO steps are MOST appropriate before the summary goes to the board? (Select TWO.)",
  "ko": "재무 이사의 비서실장 빅터가 다음 주 이사회에 낼 재무 요약 초안을 Claude로 만들었음. 매출과 이익률 수치는 업로드한 원장 파일을 바탕으로 Claude가 글로 써서 냈음. 표는 깔끔하고 문장은 확신 있으며, 이사회 재무 자료의 책임자는 최고재무책임자(CFO)임. 요약이 이사회에 가기 전에 할 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Have the CFO review the summary and the recomputed figures after the board meeting, and correct any errors in the minutes.",
    "ko": "이사회가 끝난 뒤 CFO가 요약과 다시 계산한 수치를 검토하고 오류는 회의록에서 바로잡기"
   },
   {
    "t": "Recompute the revenue and margin figures from the ledger export with code execution, and check the columns and rows used.",
    "ko": "코드 실행으로 원장 파일에서 매출과 이익률을 다시 계산하고 사용한 열과 행을 확인하기",
    "ok": true
   },
   {
    "t": "Skip further checks on the summary, since clean tables and confident wording show the figures were handled with care.",
    "ko": "표가 깔끔하고 문장에 확신이 있어 수치를 신중히 다뤘다는 뜻이므로 추가 확인은 건너뛰기"
   },
   {
    "t": "Recompute the revenue and margin figures from the ledger export in prose again, and check that they match the first answer.",
    "ko": "원장 파일로 매출과 이익률을 다시 글로 계산하게 하고 첫 답과 같은지 확인하기"
   },
   {
    "t": "Have the CFO review the summary and the recomputed figures before it is included in the board materials.",
    "ko": "이사회 자료에 넣기 전에 CFO가 요약과 다시 계산한 수치를 검토하게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "이사회 재무 요약은 오류 비용이 크고 임원 청중이며 되돌리기 어려움. 글로 만든 숫자는 코드 실행으로 다시 계산해 계산 기준까지 확인하고, 책임자인 CFO가 이사회 전에 검토해야 함. 사람 검토와 추가 검증은 함께 쓰임.",
   "wrongs": [
    "<b>A:</b> 검토 시점이 <b>이사회 뒤</b>임. 이미 보고된 수치는 되돌리기 어렵고 사후 정정은 검토를 대신하지 못함.",
    "<b>C:</b> 깔끔한 표와 확신 있는 문장은 검토 기준이 아님.",
    "<b>D:</b> 다시 계산하는 방식이 <b>글로 쓴 답</b>임. 글로 만든 숫자를 같은 방식으로 다시 받아도 계산값이 되지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "숫자를 확인하는 방법과 결과물을 확인하는 사람을 따로 생각해 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "2.3",
  "lvl": "기초",
  "q": "Adriana, a team manager, used Claude to draft the agenda for next Tuesday's internal team meeting. The agenda lists five discussion topics and will be posted in the team's shared document, where anyone on the team can edit it before the meeting. A new teammate asks whether it should go to the department director for approval first, as the team does for client deliverables. What is the MOST appropriate response?",
  "ko": "팀 매니저 아드리아나가 다음 주 화요일 내부 팀 회의 안건을 Claude로 만들었음. 안건에는 논의 주제 다섯 개가 있고, 팀원 누구나 회의 전에 고칠 수 있는 팀 공유 문서에 올라감. 새로 온 팀원이 고객 산출물처럼 본부장 승인을 먼저 받아야 하는지 물었음. 가장 적절한 답은 무엇인가?",
  "opts": [
   {
    "t": "Send the agenda to the director for approval first, since every Claude output should follow the client deliverable process.",
    "ko": "모든 Claude 결과물은 고객 산출물 절차를 따라야 하므로 먼저 본부장 승인을 받기"
   },
   {
    "t": "Use the agenda after a quick read, but also send it to the director for approval in case any topic needs changing.",
    "ko": "빠르게 읽은 뒤 쓰되 주제를 바꿔야 할 경우에 대비해 본부장에게도 승인을 받기"
   },
   {
    "t": "Use the agenda after asking Claude to confirm that it is low risk, since Claude can judge the risk of its own output.",
    "ko": "Claude가 자기 결과물의 위험을 판단할 수 있으므로 위험이 낮은지 Claude에게 확인받은 뒤 쓰기"
   },
   {
    "t": "Use the agenda after a quick read, since it is internal, low risk, and easy to change in the shared document.",
    "ko": "내부용이고 위험이 낮고 공유 문서에서 쉽게 고칠 수 있으므로 빠르게 읽은 뒤 쓰기",
    "ok": true
   }
  ],
  "explain": {
   "good": "내부 회의 안건 초안은 오류 비용이 낮고, 공유 문서에서 되돌릴 수 있고, 청중이 내부 팀이고, 규제와 관계없음. 네 기준이 모두 낮은 쪽이라 바로 써도 됨.",
   "wrongs": [
    "<b>A:</b> 결과물의 위험과 상관없이 모두 같은 절차에 올리는 것은 검토 깊이를 위험도에 맞추는 원칙에 어긋남.",
    "<b>B:</b> 승인 단계를 <b>추가로</b> 붙임. 위험이 낮은 내부 초안까지 결재에 올리면 Claude로 아낀 시간을 잃음.",
    "<b>C:</b> 위험을 판단하는 주체가 <b>Claude</b>임. 검토 수준은 사람이 네 가지 위험 기준으로 정함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "이 안건이 틀렸을 때 생기는 일과 되돌리는 방법을 생각해 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "2.3",
  "lvl": "실전",
  "q": "Tobias, an IT support lead, is using Claude to write an internal how-to guide for resetting printer settings, which only his own team will use. After six rounds of prompts, the latest two changed only a few words, and two paragraphs still read awkwardly. The facts in the guide are correct, and any errors would be easy to fix later. What should he do next?",
  "ko": "IT 지원 리드 토비아스가 자기 팀만 쓸 프린터 설정 초기화 내부 안내서를 Claude로 쓰고 있음. 프롬프트를 여섯 번 고쳤는데 최근 두 번은 단어 몇 개만 바뀌었고, 두 문단은 여전히 어색하게 읽힘. 안내서의 사실은 정확하고, 오류가 있어도 나중에 쉽게 고칠 수 있음. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Stop prompting and edit the two awkward paragraphs directly himself, then share the guide with his team.",
    "ko": "프롬프트 수정을 멈추고 어색한 두 문단을 직접 고친 뒤 팀에 안내서를 공유하기",
    "ok": true
   },
   {
    "t": "Stop prompting in this chat, have Claude in a new chat edit the two awkward paragraphs, then share the guide with his team.",
    "ko": "이 대화에서의 수정을 멈추고 새 대화의 Claude에게 어색한 두 문단을 고치게 한 뒤 팀에 공유하기"
   },
   {
    "t": "Keep prompting, but switch to the most capable model and repeat the latest request until the paragraphs read well.",
    "ko": "프롬프트 수정을 이어 가되 최상위 모델로 바꿔 문단이 자연스러워질 때까지 최근 요청을 반복하기"
   },
   {
    "t": "Stop prompting and send the two awkward paragraphs to the IT director and a technical writer for review, then share the guide.",
    "ko": "프롬프트 수정을 멈추고 어색한 두 문단을 IT 이사와 테크니컬 라이터에게 검토받은 뒤 안내서를 공유하기"
   }
  ],
  "explain": {
   "good": "최근 수정에서 변화가 거의 없는 것은 수확 체감의 신호라 프롬프트 반복을 멈춰야 함. 자기 팀만 쓰는 저위험 내부 문서이고 남은 문제가 문장 두 개뿐이므로 직접 편집하는 것이 가장 빠름.",
   "wrongs": [
    "<b>B:</b> 고치는 주체가 <b>새 대화의 Claude</b>임. 개선이 멈춘 상태에서 같은 모델에 다시 맡겨도 나아질 근거가 없음.",
    "<b>C:</b> 수확 체감 상태에서 모델만 바꾸는 것은 원인을 해결하지 않음.",
    "<b>D:</b> 다음 단계가 <b>이사와 전문가 검토</b>임. 동료나 전문가 검토는 고위험 산출물일 때 넘기는 단계라 자기 팀용 저위험 문서에는 지나침."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "개선이 멈춘 신호와 이 문서의 위험도를 함께 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "2.4",
  "lvl": "실전",
  "q": "Clara, a public relations coordinator, asked Claude to draft a press release about a new store opening, then spent an hour editing the draft for clarity, tone, and length. It now reads well. She has not yet compared the opening date, the store address, or the quote from the regional director with the source materials. The release goes to reporters this afternoon. What should she do next?",
  "ko": "홍보 코디네이터 클라라가 새 매장 개점 보도자료 초안을 Claude에게 받은 뒤 한 시간 동안 명료성, 어조, 길이를 다듬었음. 지금은 잘 읽힘. 개점일, 매장 주소, 지역 책임자 인용문은 아직 원자료와 대조하지 않았음. 보도자료는 오늘 오후 기자들에게 나감. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Send the release now, since the editing pass improved clarity and tone and would have exposed any wrong facts.",
    "ko": "편집으로 명료성과 어조가 좋아졌고 틀린 사실이 있었다면 그때 드러났을 것이므로 지금 보내기"
   },
   {
    "t": "Check the date, address, and director's quote against the source materials after reporters run the story, and correct then.",
    "ko": "기자들이 기사를 낸 뒤에 날짜, 주소, 책임자 인용문을 원자료와 대조하고 그때 바로잡기"
   },
   {
    "t": "Check the date, address, and director's quote against the source materials now, before the release goes to reporters.",
    "ko": "기자들에게 보내기 전인 지금 날짜, 주소, 책임자 인용문을 원자료와 대조하기",
    "ok": true
   },
   {
    "t": "Check the date, address, and director's quote by asking Claude whether the edited draft still matches the source materials.",
    "ko": "다듬은 초안이 여전히 원자료와 맞는지 Claude에게 물어 날짜, 주소, 책임자 인용문을 확인하기"
   }
  ],
  "explain": {
   "good": "문장을 다듬는 일은 사실 오류를 고치지 않고, 오히려 틀린 사실을 더 그럴듯하게 보이게 만들 수 있음. 원래는 편집 전에 사실을 확인해야 했고, 아직 하지 않았다면 기자에게 나가기 전에 지금 대조해야 함.",
   "wrongs": [
    "<b>A:</b> 명료성, 어조, 서식 편집은 사실을 확인하는 단계가 아님.",
    "<b>B:</b> 확인 시점이 <b>기사가 나간 뒤</b>임. 언론에 나간 보도자료는 되돌리기 어려움.",
    "<b>D:</b> 확인하는 주체가 <b>Claude</b>임. 같은 모델의 답은 원자료 대조를 대신하지 못함."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "편집으로 무엇이 좋아졌고 무엇은 확인되지 않았는지 구분할 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "2.4",
  "lvl": "실전",
  "multi": 2,
  "q": "Lukas, an e-commerce marketer, generated three drafts of a product launch email for customers, compared them against set criteria, and chose draft B. He then pasted draft A's benefits paragraph into it, because that paragraph described the benefits more concretely. Draft A had been written from an internal brief that included a sell-through target. The email goes to 50,000 customers tomorrow. Which TWO checks should he run on the merged email? (Select TWO.)",
  "ko": "이커머스 마케터 루카스가 고객용 제품 출시 메일 초안 세 개를 만들어 정해 둔 기준으로 비교했고 B안을 골랐음. 그 뒤 혜택을 더 구체적으로 설명한 A안의 혜택 문단을 B안에 붙여 넣었음. A안은 판매 목표치가 들어간 내부 브리프로 만든 초안이었음. 메일은 내일 고객 5만 명에게 나감. 합친 메일에 할 점검 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Recheck the prices, dates, and product names only in draft B's parts, since draft A's paragraph was already compared.",
    "ko": "A안 문단은 이미 비교했으므로 B안 부분의 가격, 날짜, 제품명만 원자료와 다시 대조하기"
   },
   {
    "t": "Ask Claude to remove any internal information, such as the sell-through target, and accept its word that none is left.",
    "ko": "Claude에게 판매 목표치 같은 내부 정보를 빼게 하고 남은 것이 없다는 말을 그대로 믿기"
   },
   {
    "t": "Recheck that the merged email is longer than each original draft, so that customers get the most information possible.",
    "ko": "고객이 최대한 많은 정보를 얻도록 합친 메일이 원래 초안들보다 긴지 다시 확인하기"
   },
   {
    "t": "Recheck the prices, dates, and product names in the merged email against the source materials.",
    "ko": "합친 메일의 가격, 날짜, 제품명을 원자료와 다시 대조하기",
    "ok": true
   },
   {
    "t": "Remove any internal information, such as the sell-through target, that came in with draft A's paragraph.",
    "ko": "A안 문단과 함께 들어온 판매 목표치 같은 내부 정보를 빼기",
    "ok": true
   }
  ],
  "explain": {
   "good": "초안을 섞고 다듬는 과정에서 수치와 고유명사가 바뀔 수 있으므로 편집이 끝난 뒤 원자료와 다시 대조해야 함. 외부로 나가는 메일이므로 공개 범위를 정하고, 내부 브리프에서 들어온 판매 목표치 같은 정보는 빼야 함.",
   "wrongs": [
    "<b>A:</b> 대조 범위가 <b>B안 부분뿐</b>임. 초안 비교는 기준에 맞는지 본 것이지 사실 대조가 아니라서 붙여 넣은 문단도 확인해야 함.",
    "<b>B:</b> 확인하는 주체가 <b>Claude</b>임. 5만 명에게 나가는 외부 문서의 공개 범위는 사람이 확인해야 함.",
    "<b>C:</b> 길이는 청중과 목적에서 나온 기준이 아니고, 모바일에서 읽기 어려워질 수 있음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "초안을 합치는 과정에서 새로 생길 수 있는 문제가 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "2.4",
  "lvl": "기초",
  "q": "Gloria, a sales manager, asked Claude in a regular chat for total annual revenue by region from an uploaded sales file, and Claude answered in a paragraph. She plans to put the totals on a board slide, and the year-over-year growth figures on two other slides will be calculated from them. Which approach is MOST appropriate for producing these totals?",
  "ko": "영업 매니저 글로리아가 일반 채팅에서 업로드한 판매 파일로 지역별 연간 매출 합계를 요청했고, Claude는 문단으로 답했음. 이 합계를 이사회 슬라이드에 넣을 계획이고, 다른 슬라이드 두 장의 전년 대비 성장률도 이 합계로 계산함. 이 합계를 만드는 가장 적절한 방법은 무엇인가?",
  "opts": [
   {
    "t": "Have Claude calculate the totals from the file with code execution, and skip checking the columns and rows used.",
    "ko": "코드 실행으로 파일에서 합계를 계산하게 하고 사용한 열과 행 확인은 건너뛰기"
   },
   {
    "t": "Have Claude calculate the totals from the file again in prose, and check that they match the first paragraph's totals.",
    "ko": "파일로 합계를 다시 글로 계산하게 하고 첫 문단의 합계와 같은지 확인하기"
   },
   {
    "t": "Use the paragraph totals as they are, and recalculate them only if a board member questions one of the numbers.",
    "ko": "문단의 합계를 그대로 쓰고 이사가 숫자를 문제 삼을 때만 다시 계산하기"
   },
   {
    "t": "Have Claude calculate the totals from the file with code execution, and check which columns and rows were used.",
    "ko": "코드 실행으로 파일에서 합계를 계산하게 하고 어떤 열과 행을 썼는지 확인하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "보고나 결정에 쓸 숫자는 코드 실행으로 계산해 행 단위로 추적할 수 있어야 함. 틀린 합계가 들어가면 그 합계로 계산한 성장률 슬라이드까지 함께 틀림. 코드도 Claude가 쓰므로 사용한 열과 행을 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 계산 기준 확인을 <b>건너뜀</b>. 사용한 열이나 제외한 행이 틀리면 코드 계산도 틀림.",
    "<b>B:</b> 다시 계산하는 방식이 <b>글로 쓴 답</b>임. 두 문단이 같아도 계산한 값이라는 보장이 없음.",
    "<b>C:</b> 이사회에 보고한 뒤의 재계산은 이미 틀린 슬라이드를 되돌리지 못함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "이 합계로 계산하는 다른 숫자가 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "2.4",
  "lvl": "기초",
  "q": "Maya, a marketing lead, needs to send her chief marketing officer a weekly campaign update through the company messenger, which the CMO reads on a phone between meetings. Claude's accurate draft opens with three paragraphs on methodology, and the decision the CMO must make this week about moving budget between channels appears only at the end. Which edit is MOST appropriate?",
  "ko": "마케팅 리드 마야가 회의 사이에 휴대폰으로 메시지를 읽는 최고마케팅책임자(CMO)에게 회사 메신저로 주간 캠페인 현황을 보내야 함. Claude의 정확한 초안은 분석 방법을 설명하는 세 문단으로 시작하고, CMO가 이번 주에 정해야 할 채널 간 예산 이동 결정은 맨 끝에만 나옴. 가장 적절한 편집은 무엇인가?",
  "opts": [
   {
    "t": "Attach the full analysis as a document and send it with no message, so the CMO can read it later at a desk.",
    "ko": "CMO가 나중에 자리에서 읽을 수 있도록 메시지 없이 전체 분석을 문서로 첨부해 보내기"
   },
   {
    "t": "Put the methodology summary in the first line, then list the budget decision and key figures as short items below it.",
    "ko": "분석 방법 요약을 첫 줄에 두고 그 아래에 예산 결정과 핵심 수치를 짧은 항목으로 나열하기"
   },
   {
    "t": "Put the budget decision and its deadline in the first line, then list the key figures as short items below it.",
    "ko": "예산 결정과 기한을 첫 줄에 두고 그 아래에 핵심 수치를 짧은 항목으로 나열하기",
    "ok": true
   },
   {
    "t": "Keep the budget decision and its deadline at the end, then shorten the methodology into short items above it.",
    "ko": "예산 결정과 기한은 맨 끝에 두고 그 위의 분석 방법을 짧은 항목으로 줄이기"
   }
  ],
  "explain": {
   "good": "임원에게는 결정할 사항과 그 영향을 결론부터 간결하게 보여야 함. 휴대폰 메신저로 읽히므로 서식도 짧은 항목이 맞음. 결정 요청을 첫 줄에 두고 근거 수치를 짧게 붙이는 것이 청중과 채널에 모두 맞음.",
   "wrongs": [
    "<b>A:</b> 회의 사이에 휴대폰으로 읽는 상황에서 결정 요청이 문서 안에 묻혀 이번 주 결정이 늦어질 수 있음.",
    "<b>B:</b> 첫 줄이 <b>분석 방법</b>임. 임원에게는 방법과 과정보다 결정 사항을 먼저 보여야 함.",
    "<b>D:</b> 결정 요청의 <b>위치가 그대로 맨 끝</b>임. 길이는 줄어도 CMO가 결정 사항을 늦게 발견함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "CMO가 이 메시지를 어디서 어떻게 읽는지, 그리고 무엇을 해야 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "3.1",
  "lvl": "실전",
  "q": "Nora, a finance operations specialist, exported a vendor payment log from two systems and combined them. The file has duplicate rows, three different date formats, and vendor names spelled inconsistently. She needs a cleaned spreadsheet she can hand to the controller as an .xlsx file today, along with the total paid to each vendor this month. Which approach BEST fits this task?",
  "ko": "재무 운영 담당자 Nora는 두 시스템에서 업체 지급 기록을 내보내 하나로 합쳤음. 파일에는 중복된 행이 있고, 날짜 형식이 세 가지로 섞여 있고, 업체 이름 표기도 제각각임. 오늘 안에 정리된 스프레드시트를 .xlsx 파일로 재무 책임자에게 넘겨야 하고, 이번 달 업체별 지급 합계도 함께 내야 함. 이 일에 가장 잘 맞는 방법은 무엇인가?",
  "opts": [
   {
    "t": "Upload the export and have Claude clean it in its written answer, returning per-vendor totals as a table to copy into Excel.",
    "ko": "내보낸 파일을 올리고 글 답변 안에서 정리하게 해서 업체별 합계를 Excel에 복사할 표로 받기"
   },
   {
    "t": "Upload the export to Research and have Claude look up each vendor's correct name and payment terms online before cleaning.",
    "ko": "내보낸 파일을 연구 기능에 올리고 정리하기 전에 업체마다 올바른 이름과 지급 조건을 온라인에서 찾게 하기"
   },
   {
    "t": "Upload the export and have Claude clean it with code execution, returning per-vendor totals and a downloadable .xlsx file.",
    "ko": "내보낸 파일을 올리고 코드 실행으로 정리하게 해서 업체별 합계와 내려받을 수 있는 .xlsx 파일을 받기",
    "ok": true
   },
   {
    "t": "Upload the export to a Project's knowledge base and have Claude clean it there, returning per-vendor totals in each new chat.",
    "ko": "내보낸 파일을 프로젝트 지식 기반에 올려 그 안에서 정리하게 하고, 새 채팅마다 업체별 합계를 받기"
   }
  ],
  "hint": "결과로 무엇을 받아야 하는지, 숫자가 얼마나 정확해야 하는지 볼 것.",
  "explain": {
   "good": "중복 제거, 날짜 형식 통일 같은 데이터 정리와 업체별 합계는 코드 실행이 맞는 일임. 코드 실행은 계산을 실제로 실행하고 .xlsx처럼 내려받을 수 있는 파일도 만들어 줌.",
   "wrongs": [
    "<b>A:</b> 정리와 합계를 <b>글 답변</b>으로 받음. 일반 답변은 그럴듯해 보이는 틀린 숫자를 만들 수 있고, 파일도 직접 다시 만들어야 함.",
    "<b>B:</b> 업체 이름 표기와 중복은 <b>파일 안에서</b> 정리할 문제임. 외부 조사는 필요 없고 합계 계산도 해결되지 않음.",
    "<b>D:</b> 오늘 한 번 할 일이라 <b>지식 기반에 둘 이유</b>가 없음. 합계를 실제로 계산하는 방법도 정하지 않음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "3.1",
  "lvl": "실전",
  "q": "Victor, a sales operations manager, built a nine-step procedure for turning raw quarterly numbers into the company's PowerPoint template, covering slide order, chart styles, and footnote rules. He wrote all nine steps into the instructions of his Northeast region Project, and the output now matches the template. He also runs separate Projects for two other regions and wants the same procedure there without maintaining three copies. What should Victor do next?",
  "ko": "영업 운영 매니저 Victor는 분기 원자료를 회사 PowerPoint 템플릿으로 바꾸는 아홉 단계 절차를 만들었음. 절차에는 슬라이드 순서, 차트 스타일, 각주 규칙이 들어 있음. 아홉 단계를 모두 북동부 지역 프로젝트의 지침에 적었고, 이제 결과가 템플릿과 맞음. Victor는 다른 두 지역의 프로젝트도 따로 운영하는데, 사본 세 개를 관리하지 않고 같은 절차를 쓰고 싶어 함. Victor가 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Package the nine-step procedure as a Skill, so it can be reused in all three regional Projects from one place.",
    "ko": "아홉 단계 절차를 스킬로 만들어 한곳에서 관리하며 세 지역 프로젝트 모두에서 다시 쓰기",
    "ok": true
   },
   {
    "t": "Copy the nine-step procedure into the instructions of the other two regional Projects, so it can be reused in all three.",
    "ko": "아홉 단계 절차를 다른 두 지역 프로젝트의 지침에도 복사해 세 곳 모두에서 다시 쓰기"
   },
   {
    "t": "Save the nine-step procedure as a memory entry, so Claude recalls it in all three regional Projects from one place.",
    "ko": "아홉 단계 절차를 메모리 항목으로 저장해 세 지역 프로젝트 모두에서 Claude가 떠올리게 하기"
   },
   {
    "t": "Move all three regional Projects into the Northeast Project, so the nine-step procedure in its instructions applies to every region.",
    "ko": "세 지역 프로젝트를 모두 북동부 프로젝트로 합쳐 그 지침의 아홉 단계 절차가 모든 지역에 적용되게 하기"
   }
  ],
  "hint": "여러 단계 절차를 여러 프로젝트에서 한 번에 관리하려면 어느 층에 둬야 하는지 볼 것.",
  "explain": {
   "good": "순서가 있는 여러 단계 절차를 여러 프로젝트에서 같은 방식으로 써야 함. 스킬은 이런 절차를 담는 곳이고 계정 단위라 여러 프로젝트에서 다시 쓸 수 있음. 한곳만 고치면 되므로 사본 세 개를 관리할 필요가 없음.",
   "wrongs": [
    "<b>B:</b> 절차를 <b>지침 사본 세 개</b>로 관리함. Victor가 피하려던 방식이고, 한 곳만 고치고 나머지를 빠뜨리면 지역마다 결과가 달라짐.",
    "<b>C:</b> 절차를 담는 곳이 <b>메모리</b>임. 메모리는 같은 내용을 매번 정확히 기억한다는 보장이 없어 반드시 지킬 절차는 스킬이나 지침에 둠.",
    "<b>D:</b> <b>지역별 프로젝트를 합쳐서</b> 지역마다 따로 두던 자료와 대화가 섞임. 절차를 함께 쓰려고 업무 분리를 없앨 필요는 없음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화"
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "3.1",
  "lvl": "기초",
  "q": "Dmitri, an office manager in Seoul, hears that the city announced changes to public bike rental fees this morning. Before a staff meeting in an hour, he wants a three-line summary of what changed so he can tell colleagues who commute by bike. He does not need a comparison with other cities or a full report, but he wants to know where the information came from. Which approach BEST fits?",
  "ko": "서울의 사무실 관리자 Dmitri는 시가 오늘 아침 공공자전거 요금 개편을 발표했다는 소식을 들었음. 한 시간 뒤 직원 회의 전에, 자전거로 출퇴근하는 동료들에게 알려 줄 수 있게 바뀐 내용을 세 줄로 요약하고 싶어 함. 다른 도시와 비교하거나 긴 보고서를 만들 필요는 없고, 정보의 출처는 알고 싶어 함. 가장 잘 맞는 방법은 무엇인가?",
  "opts": [
   {
    "t": "Ask through Research, requesting a three-line summary of this morning's fee announcement with its source.",
    "ko": "연구 기능으로 오늘 아침 요금 발표를 출처와 함께 세 줄로 요약해 달라고 요청하기"
   },
   {
    "t": "Ask in a chat without web search, requesting a three-line summary of this morning's fee announcement from what Claude knows.",
    "ko": "웹 검색 없이 채팅에서 Claude가 아는 내용으로 오늘 아침 요금 발표를 세 줄로 요약해 달라고 요청하기"
   },
   {
    "t": "Ask in a new Project with the city's past fee notices uploaded, requesting a three-line summary of this morning's announcement.",
    "ko": "시의 지난 요금 공지를 올린 새 프로젝트에서 오늘 아침 발표를 세 줄로 요약해 달라고 요청하기"
   },
   {
    "t": "Ask in a chat with web search, requesting a three-line summary of this morning's fee announcement with its source.",
    "ko": "웹 검색을 쓰는 채팅에서 오늘 아침 요금 발표를 출처와 함께 세 줄로 요약해 달라고 요청하기",
    "ok": true
   }
  ],
  "hint": "정보가 언제 나온 것인지와 출처를 몇 개나 비교해야 하는지 볼 것.",
  "explain": {
   "good": "오늘 나온 발표 하나를 빠르게 확인하는 일임. 학습 기준 시점 이후의 정보라 검색이 필요함. 여러 출처를 비교할 일은 아니므로 채팅의 웹 검색으로 충분함.",
   "wrongs": [
    "<b>A:</b> <b>연구 기능</b>은 검색과 정리를 여러 번 반복하는 기능임. 발표 하나를 확인하는 데는 시간과 사용량만 더 듦.",
    "<b>B:</b> <b>검색 없이</b> 요청하면 오늘 발표는 학습 기준 시점 이후라 Claude가 알 수 없음.",
    "<b>C:</b> <b>지난 공지</b>에는 오늘 발표가 없음. 한 번 확인하고 끝날 일에 프로젝트를 만들 이유도 없음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "3.2",
  "lvl": "실전",
  "q": "Sunita, the customer communications manager, sends about 400 welcome emails a day to new loyalty program members. Each email fills a fixed template with the customer's name, membership tier, and home store, and compliance has already approved the wording. A team member reviews a sample of emails before each daily send. Her director suggests using Opus because the emails go to customers. Which setup is MOST appropriate?",
  "ko": "고객 커뮤니케이션 매니저 Sunita는 새 멤버십 가입 고객에게 하루 약 400통의 환영 메일을 보냄. 메일마다 정해진 템플릿에 고객 이름, 회원 등급, 주 이용 매장만 채우고, 문구는 준법 부서가 이미 승인했음. 매일 발송 전에 팀원 한 명이 메일 일부를 표본으로 확인함. 이사는 고객에게 가는 메일이니 Opus를 쓰자고 제안함. 가장 적절한 설정은 무엇인가?",
  "opts": [
   {
    "t": "Use Haiku for the welcome emails, and drop the daily sample review to save time before each send.",
    "ko": "환영 메일은 Haiku로 만들고, 시간을 아끼기 위해 매일 발송 전 표본 확인을 없애기"
   },
   {
    "t": "Use Haiku for the welcome emails, and keep the daily sample review before each send.",
    "ko": "환영 메일은 Haiku로 만들고, 매일 발송 전 표본 확인은 그대로 하기",
    "ok": true
   },
   {
    "t": "Use Opus for the welcome emails, since they go to customers, and keep the daily sample review before each send.",
    "ko": "고객에게 가는 메일이므로 Opus로 만들고, 매일 발송 전 표본 확인은 그대로 하기"
   },
   {
    "t": "Use Opus for the welcome emails, since they go to customers, and drop the daily sample review before each send.",
    "ko": "고객에게 가는 메일이므로 Opus로 만들고, 매일 발송 전 표본 확인은 없애기"
   }
  ],
  "hint": "독자가 누구인지보다 일의 구조가 얼마나 정해져 있는지 보고, 지금 있는 안전장치를 유지할지도 볼 것.",
  "explain": {
   "good": "정해진 템플릿에 이름, 회원 등급, 주 이용 매장만 채우는 대량 작업이고 문구도 이미 승인되어 있음. 판단이 거의 필요 없어 Haiku가 맞음. 발송 전 표본 확인은 위험이 낮은 대량 작업에서도 유지하는 안전장치임.",
   "wrongs": [
    "<b>A:</b> 모델은 맞음. 그런데 <b>표본 확인까지 없애면</b> 고객에게 가는 메일의 오류를 발송 전에 잡을 장치가 사라짐.",
    "<b>C:</b> <b>고객에게 간다는 이유만으로</b> 최상위 등급을 고름. 템플릿을 채우는 일이라 품질 차이 없이 시간과 사용량만 더 듦.",
    "<b>D:</b> <b>고객에게 간다는 이유만으로</b> 최상위 등급을 고르고, 발송 전 표본 확인까지 없앰."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "3.2",
  "lvl": "기초",
  "q": "Elif, an executive assistant, uses Sonnet for quick tasks such as rewording calendar invites and drafting one-line replies, and she wants faster responses for them. She read that Claude thinks before answering, so she looked through her settings for a switch to turn thinking off, but found none. She still wants deep reasoning for her monthly travel budget review. What should Elif do next?",
  "ko": "임원 비서 Elif는 일정 초대 문구 수정, 한 줄 답장 초안 같은 간단한 일에 Sonnet을 쓰고, 이런 일은 답이 더 빨리 오길 원함. Claude가 답하기 전에 사고한다는 글을 읽고 설정에서 사고를 끄는 스위치를 찾아봤는데 없었음. 월간 출장 예산 검토에는 여전히 깊은 추론이 필요함. Elif가 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Lower the effort level from the model menu next to the send button for every task, including the monthly budget review.",
    "ko": "월간 예산 검토를 포함한 모든 작업에서 전송 버튼 옆 모델 메뉴의 노력 수준을 낮추기"
   },
   {
    "t": "Keep searching the account settings for a thinking toggle, since turning thinking off is the only way to speed up the quick tasks.",
    "ko": "사고를 꺼야만 간단한 작업이 빨라지므로 계정 설정에서 사고 토글을 계속 찾기"
   },
   {
    "t": "Lower the effort level from the model menu next to the send button for the quick tasks, and keep it higher for the budget review.",
    "ko": "간단한 작업은 전송 버튼 옆 모델 메뉴에서 노력 수준을 낮추고, 예산 검토에는 더 높은 수준을 유지하기",
    "ok": true
   },
   {
    "t": "Add 'answer quickly without thinking' to every quick request, and keep the effort level the same for the budget review.",
    "ko": "간단한 요청마다 '생각하지 말고 빨리 답해 줘'를 덧붙이고, 예산 검토의 노력 수준은 그대로 두기"
   }
  ],
  "hint": "사고의 양을 실제로 정하는 설정이 무엇인지, 그 설정을 어떤 작업에 적용할지 볼 것.",
  "explain": {
   "good": "지금 주요 모델은 사고를 끌 수 없고 사고 토글도 보이지 않음. 사고의 양은 노력 수준으로 조절하며, 노력 수준은 전송 버튼 옆 모델 메뉴에서 바꿈. 간단한 작업만 낮추고 깊은 추론이 필요한 예산 검토는 높게 둠.",
   "wrongs": [
    "<b>A:</b> 노력 수준을 낮추는 방법은 맞음. 그런데 범위가 <b>예산 검토까지</b>라 깊은 추론이 필요한 작업의 품질이 떨어짐.",
    "<b>B:</b> 지금 주요 모델에는 <b>사고 토글이 없음</b>. 없는 설정을 계속 찾게 됨.",
    "<b>D:</b> <b>요청 문구</b>로는 사고의 양을 정하는 설정이 바뀌지 않음. 사고의 양은 노력 수준으로 조절함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "3.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Andre, the support operations manager, is planning a monthly support ticket review. Step 1 sorts about 5,000 tickets into eight fixed issue categories. Step 2 counts tickets per category and the change from last month. Step 3 drafts a routine summary for the support team. Step 4 interprets conflicting customer comments to recommend next quarter's product fixes to executives. Which TWO assignments BEST balance cost, speed, and accuracy? (Select TWO.)",
  "ko": "고객지원 운영 매니저 Andre는 매달 하는 고객 문의 검토를 계획하고 있음. 1단계는 문의 약 5,000건을 정해진 이슈 범주 여덟 개로 분류함. 2단계는 범주별 건수와 전월 대비 변화를 계산함. 3단계는 지원팀에 보낼 일상 요약 초안을 씀. 4단계는 엇갈리는 고객 의견을 해석해 다음 분기 제품 개선안을 경영진에게 권고함. 비용, 속도, 정확성의 균형을 가장 잘 맞추는 배정 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Use Opus for Step 1, sorting the tickets into the eight fixed issue categories.",
    "ko": "1단계에서 Opus로 문의를 정해진 이슈 범주 여덟 개로 분류하기"
   },
   {
    "t": "Use Haiku for Step 1, sorting the tickets into the eight fixed issue categories.",
    "ko": "1단계에서 Haiku로 문의를 정해진 이슈 범주 여덟 개로 분류하기",
    "ok": true
   },
   {
    "t": "Use Haiku for Step 2, writing out tickets per category and the monthly change in text.",
    "ko": "2단계에서 Haiku로 범주별 건수와 전월 대비 변화를 글로 적게 하기"
   },
   {
    "t": "Use code execution for Step 2, counting tickets per category and the monthly change.",
    "ko": "2단계에서 코드 실행으로 범주별 건수와 전월 대비 변화를 계산하기",
    "ok": true
   },
   {
    "t": "Use Haiku for Step 4, interpreting conflicting comments to recommend product fixes.",
    "ko": "4단계에서 Haiku로 엇갈리는 고객 의견을 해석해 제품 개선안을 권고하게 하기"
   }
  ],
  "hint": "각 단계가 정해진 처리인지, 정확한 수치인지, 해석과 판단인지 나눠 볼 것.",
  "explain": {
   "good": "정해진 범주로 대량 분류하는 1단계는 Haiku의 조건에 맞음. 정확한 건수와 증감이 필요한 2단계는 모델을 고르기보다 코드 실행으로 실제 계산하는 것이 맞음. 단계마다 요구가 달라 맞는 도구도 다름.",
   "wrongs": [
    "<b>A:</b> 같은 1단계에 <b>Opus</b>를 씀. 규칙이 정해진 대량 분류라 비용과 시간만 더 듦.",
    "<b>C:</b> 같은 2단계를 <b>글로 계산</b>하게 함. 일반 답변은 그럴듯해 보이는 틀린 숫자를 낼 수 있음.",
    "<b>E:</b> 경영진용 판단 단계를 <b>가장 빠른 등급</b>으로 내림. 엇갈리는 의견 해석에는 Opus가 맞음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "3.2",
  "lvl": "기초",
  "q": "Yusuf, a procurement specialist, is using Sonnet in a short chat to summarize a supplier contract he uploaded a few minutes ago. The summary is fine, but he now needs a careful reading of three ambiguous liability clauses before a negotiation call tomorrow. The chat is only a few messages long, and the contract and his notes are already in it. What is the MOST appropriate next step?",
  "ko": "구매 담당자 Yusuf는 몇 분 전에 올린 공급 계약서를 짧은 채팅에서 Sonnet으로 요약하고 있음. 요약은 괜찮은데, 내일 협상 통화 전에 모호한 책임 조항 세 개를 꼼꼼히 해석해야 함. 채팅은 메시지 몇 개 분량이고 계약서와 메모가 이미 들어 있음. 다음에 할 일로 가장 적절한 것은 무엇인가?",
  "opts": [
   {
    "t": "Switch to Opus from the model menu in this chat, and ask for the liability clause analysis in the next reply.",
    "ko": "이 채팅에서 모델 메뉴로 Opus로 바꾸고, 다음 응답에서 책임 조항 분석을 요청하기",
    "ok": true
   },
   {
    "t": "Switch to Opus from the model menu in a new chat, and upload the contract and notes again before asking for the analysis.",
    "ko": "새 채팅에서 모델 메뉴로 Opus를 고르고, 계약서와 메모를 다시 올린 뒤 분석을 요청하기"
   },
   {
    "t": "Switch to Haiku from the model menu in this chat, and ask for the liability clause analysis so the reply comes faster.",
    "ko": "답이 빨리 오도록 이 채팅에서 모델 메뉴로 Haiku로 바꾸고 책임 조항 분석을 요청하기"
   },
   {
    "t": "Stay on Sonnet in this chat, and ask for the liability clause analysis again with 'read very carefully' added to it.",
    "ko": "이 채팅에서 Sonnet을 그대로 쓰고 '아주 꼼꼼히 읽어 줘'를 덧붙여 책임 조항 분석을 다시 요청하기"
   }
  ],
  "hint": "모델을 바꾸면 지금 대화의 내용이 어떻게 되는지 떠올릴 것.",
  "explain": {
   "good": "모호한 조항 해석은 미묘한 판단이 필요한 일이라 Opus가 맞음. 모델은 대화 중간에도 바꿀 수 있고 다음 응답부터 적용됨. 대화가 짧고 계약서와 메모가 이미 들어 있으므로 같은 채팅에서 바꾸는 것이 가장 간단함.",
   "wrongs": [
    "<b>B:</b> Opus로 바꾸는 것은 맞음. 그런데 모델은 <b>같은 대화에서도 바꿀 수 있어</b> 새 채팅을 열고 자료를 다시 올릴 필요가 없음.",
    "<b>C:</b> 해석이 필요한 일을 <b>더 빠른 등급</b>으로 내림. 모호한 조항을 읽는 깊이가 더 얕아짐.",
    "<b>D:</b> 같은 모델에서 <b>요청 문구만 세게</b> 함. 문구를 강조해도 추론 깊이는 바뀌지 않음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "3.3",
  "lvl": "기초",
  "q": "Hana, a product marketing lead, works in a long-running Project for an upcoming launch, with memory turned on. She wants to explore a few unconventional positioning ideas the team has not approved, and she does not want them to shape Project memory or later suggestions. She does want the chat to stay in the Project's chat history so she can look back at it. What should Hana do?",
  "ko": "제품 마케팅 리드 Hana는 메모리를 켠 채 곧 있을 출시를 위한 프로젝트에서 오래 일해 왔음. 팀이 승인하지 않은 파격적인 포지셔닝 아이디어 몇 가지를 탐색하고 싶은데, 이 아이디어가 프로젝트 메모리나 이후 제안에 반영되길 원하지 않음. 그래도 나중에 다시 볼 수 있게 이 채팅은 프로젝트의 대화 기록에 남기고 싶어 함. Hana가 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Start a new chat in the Project and turn off memory from the + menu after the brainstorm is finished.",
    "ko": "프로젝트에서 새 채팅을 열고 브레인스토밍을 마친 뒤 '+' 메뉴에서 메모리를 끄기"
   },
   {
    "t": "Start an incognito chat inside the Project, so the ideas stay out of Project memory and later suggestions.",
    "ko": "프로젝트 안에서 시크릿 채팅을 열어 아이디어가 프로젝트 메모리와 이후 제안에 쓰이지 않게 하기"
   },
   {
    "t": "Start a new chat in the Project and ask Claude in the first message not to remember any ideas from this chat.",
    "ko": "프로젝트에서 새 채팅을 열고 첫 메시지에서 이 채팅의 아이디어를 기억하지 말라고 Claude에게 말하기"
   },
   {
    "t": "Start a new chat in the Project and turn off memory from the + menu before sending the first message.",
    "ko": "프로젝트에서 새 채팅을 열고 첫 메시지를 보내기 전에 '+' 메뉴에서 메모리를 끄기",
    "ok": true
   }
  ],
  "hint": "프로젝트 안에서 쓸 수 있는 방법이 무엇인지, 그 설정을 언제 해야 하는지 볼 것.",
  "explain": {
   "good": "프로젝트 안에서는 시크릿 채팅을 쓸 수 없어 대화별 메모리 끄기를 씀. 첫 메시지를 보내기 전에 '+' 메뉴에서 끄면 그 대화는 메모리를 쓰지도 쌓지도 않고, 대화 기록에는 남아 나중에 다시 볼 수 있음.",
   "wrongs": [
    "<b>A:</b> 끄는 <b>시점</b>이 브레인스토밍 뒤임. 대화별 메모리 끄기는 첫 메시지를 보내기 전에 설정해야 함.",
    "<b>B:</b> <b>프로젝트 안에서는 시크릿 채팅을 쓸 수 없음</b>. 시크릿 채팅은 대화 기록에도 남지 않아 Hana가 원하는 것과도 맞지 않음.",
    "<b>C:</b> <b>대화 안의 요청</b>은 메모리 설정을 바꾸지 않음. 대화를 메모리에서 빼려면 설정으로 꺼야 함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "3.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Olu, a pricing analyst, has spent a long afternoon in one conversation in the pricing team's shared Project, building a discount approval framework with three tiers and fixed thresholds. In recent replies, Claude has started mixing up the tiers. The framework is now final. Olu still needs to apply it to five remaining product lines, and the whole team will use the same framework in their own conversations next quarter. Which TWO actions BEST fit? (Select TWO.)",
  "ko": "가격 분석가 Olu는 가격팀이 함께 쓰는 프로젝트의 한 대화에서 오후 내내 세 등급과 고정 기준값으로 된 할인 승인 체계를 만들었음. 최근 응답에서 Claude가 등급을 섞어 쓰기 시작했음. 체계는 이제 확정되었음. Olu는 남은 제품군 다섯 개에 이 체계를 적용해야 하고, 다음 분기에는 팀 전체가 각자의 대화에서 같은 체계를 씀. 가장 잘 맞는 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Have Claude summarize the final framework, progress, and open questions, and continue the product lines in a new chat with that summary.",
    "ko": "확정된 체계, 진행 상황, 남은 질문을 Claude에게 요약받아 그 요약으로 새 채팅에서 남은 제품군 작업을 이어 가기",
    "ok": true
   },
   {
    "t": "Have Claude restate the final framework in this chat, and continue the remaining product lines in the same conversation.",
    "ko": "확정된 체계를 이 채팅에서 Claude에게 다시 말하게 한 뒤 같은 대화에서 남은 제품군 작업을 이어 가기"
   },
   {
    "t": "Save the final framework to Olu's memory, so every team conversation can refer to it next quarter.",
    "ko": "다음 분기 팀의 모든 대화가 참고하도록 확정된 체계를 Olu의 메모리에 저장하기"
   },
   {
    "t": "Paste this entire conversation into a new chat, and continue the remaining product lines from there.",
    "ko": "이 대화 전체를 새 채팅에 붙여넣고 거기서 남은 제품군 작업을 이어 가기"
   },
   {
    "t": "Save the final framework as a document in the Project's knowledge base, so every team conversation can refer to it.",
    "ko": "확정된 체계를 문서로 만들어 프로젝트 지식 기반에 저장해 팀의 모든 대화가 참고하게 하기",
    "ok": true
   }
  ],
  "hint": "지금 대화를 어떻게 이어 갈지와 다음 분기 팀이 무엇을 참고할지를 나눠 볼 것.",
  "explain": {
   "good": "긴 대화 후반에 등급이 섞이기 시작했으므로 결정과 진행 상황을 요약해 새 대화로 옮김. 확정된 체계는 다음 분기 팀 전체가 쓸 정보라 프로젝트 지식 기반에 저장함. 요약 후 새 대화와 영구 저장은 함께 쓸 수 있음.",
   "wrongs": [
    "<b>B:</b> <b>같은 긴 대화</b>를 계속 씀. 체계를 다시 말하게 해도 대화가 더 길어져 같은 혼동이 되풀이됨.",
    "<b>C:</b> 저장하는 곳이 <b>Olu 개인의 메모리</b>임. 다른 팀원의 대화로는 이어지지 않고, 같은 내용을 정확히 기억한다는 보장도 없음.",
    "<b>D:</b> 요약 대신 <b>대화 전체</b>를 붙여넣음. 새 대화도 처음부터 분량이 차서 같은 문제가 되풀이됨."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화"
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "3.3",
  "lvl": "실전",
  "q": "Kwame moved from a regional sales role to the company's partnerships team last month. He reviewed his saved memory and found that nearly every entry describes his old territory, old manager, and old quota, and these details keep showing up in partnership drafts. He has decided to reset memory and start fresh. A few old entries might be useful if he is asked to cover his former region again. What should Kwame do before resetting?",
  "ko": "Kwame은 지난달 지역 영업 담당에서 회사 제휴팀으로 옮겼음. 저장된 메모리를 검토해 보니 거의 모든 항목이 예전 담당 지역, 예전 상사, 예전 목표치에 관한 것이었고, 이 내용이 제휴 업무 초안에 계속 나옴. Kwame은 메모리를 재설정하고 새로 시작하기로 했음. 다만 예전 지역을 다시 맡게 되면 옛 항목 몇 개는 쓸모가 있을 수 있음. 재설정하기 전에 Kwame이 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Reset his memory first, then export it, so the saved copy contains only the clean state.",
    "ko": "저장본에 깨끗한 상태만 남도록 메모리를 먼저 재설정한 뒤 내보내기"
   },
   {
    "t": "Export his current memory first, then reset it, since a memory reset cannot be undone.",
    "ko": "메모리 재설정은 되돌릴 수 없으므로 지금 메모리를 먼저 내보낸 뒤 재설정하기",
    "ok": true
   },
   {
    "t": "Reset his current memory first, then rely on Claude to rebuild old entries, since a reset can be redone later.",
    "ko": "재설정은 나중에 되돌릴 수 있으므로 지금 메모리를 먼저 재설정하고 옛 항목은 Claude가 다시 쌓아 주길 기대하기"
   },
   {
    "t": "Export his current memory first, then skip the reset and start partnership chats in incognito instead.",
    "ko": "지금 메모리를 먼저 내보낸 뒤 재설정은 하지 않고 제휴 업무 채팅을 시크릿 채팅으로 시작하기"
   }
  ],
  "hint": "재설정을 되돌릴 수 있는지, 그 전에 무엇을 남겨 둘 수 있는지 볼 것.",
  "explain": {
   "good": "메모리 재설정은 되돌릴 수 없음. 나중에 쓸모 있을 수 있는 항목이 있으므로 큰 변경 전에 먼저 내보내 두고 재설정함.",
   "wrongs": [
    "<b>A:</b> 순서가 <b>거꾸로</b>임. 재설정한 뒤에 내보내면 옛 항목은 이미 지워져 저장본에 남지 않음.",
    "<b>C:</b> 재설정은 <b>되돌릴 수 없음</b>. 지운 항목을 Claude가 그대로 다시 만들어 준다는 보장도 없음.",
    "<b>D:</b> 내보내기까지는 맞음. 그런데 <b>재설정 대신 시크릿 채팅</b>을 쓰면 옛 항목은 다른 채팅에 계속 쓰이고, 시크릿 채팅에서는 새 업무의 선호도 쌓이지 않음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화"
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "3.1",
  "lvl": "기초",
  "q": "Priscila, a warehouse shift supervisor, wants a simple tool her team leads can open to enter how many orders each picker finished per hour and see who is above or below the target pace. She does not write code, and she wants to keep adjusting the tool by asking Claude for changes, such as adding a column for break time. Which approach BEST fits?",
  "ko": "물류 창고 교대 관리자 Priscila는 조장들이 열어서 작업자별 시간당 처리 주문 수를 입력하고 목표 속도보다 빠른지 느린지 볼 수 있는 간단한 도구를 원함. Priscila는 코드를 쓰지 않고, 휴식 시간 열을 추가하는 것처럼 Claude에게 수정을 요청하며 도구를 계속 고쳐 가고 싶어 함. 가장 잘 맞는 방법은 무엇인가?",
  "opts": [
   {
    "t": "Ask Claude to write the tool's code as an inline chat answer, so a developer can install it and she can request changes later.",
    "ko": "도구의 코드를 대화 속 답변으로 받아 개발자가 설치하게 하고, 나중에 대화로 수정을 요청하기"
   },
   {
    "t": "Ask Claude to build the tool as an artifact, so it opens beside the chat and she can request changes in conversation.",
    "ko": "도구를 아티팩트로 만들어 달라고 요청해 대화 옆에 열어 두고 대화로 수정을 요청하기",
    "ok": true
   },
   {
    "t": "Ask Claude to save the tool's layout to memory, so it can be recalled and she can request changes in conversation later.",
    "ko": "도구의 화면 구성을 메모리에 저장하게 해 두고, 나중에 대화로 불러와 수정을 요청하기"
   },
   {
    "t": "Ask Claude to compare existing pace trackers through Research, so she can buy one and request changes in conversation later.",
    "ko": "연구 기능으로 기존 작업 속도 관리 도구를 비교하게 해 하나를 산 뒤 대화로 수정을 요청하기"
   }
  ],
  "hint": "누가 결과물을 열어 쓰는지, 수정은 어떤 방식으로 하고 싶은지 볼 것.",
  "explain": {
   "good": "코드를 쓰지 않는 사람이 팀에서 열어 쓸 작은 도구를 만들고 계속 고치려는 상황임. 아티팩트는 대화 옆에 따로 열리는 결과물이고, 코드를 직접 쓰지 않아도 대화로 요청해 작동하는 도구를 만들고 고칠 수 있음.",
   "wrongs": [
    "<b>A:</b> <b>코드를 대화 답변으로 받아</b> 개발자에게 넘기면 Priscila가 대화로 직접 만들고 고칠 수 있는 장점을 잃음.",
    "<b>C:</b> <b>메모리</b>는 업무 관련 사실과 선호를 이어 주는 기능임. 도구를 만들거나 보관하는 곳으로 쓸 수 없음.",
    "<b>D:</b> 도구를 <b>사기 위한 조사</b>로 방향이 바뀜. 대화로 만들고 고칠 수 있는 일에 외부 제품 조사는 필요 없음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "3.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Every morning, Ravi, a project coordinator in product engineering, writes a short status note for his director. The note draws on the team's project tracker documents in Google Drive, which engineers update several times a day, plus a quick check of whether any industry regulator announced something relevant that morning. Right now he uploads the tracker files and searches the news himself before each note. Which TWO choices BEST improve this routine? (Select TWO.)",
  "ko": "제품 엔지니어링팀의 프로젝트 코디네이터 Ravi는 매일 아침 이사에게 짧은 상황 메모를 씀. 메모는 엔지니어들이 하루에도 여러 번 고치는 Google Drive의 프로젝트 추적 문서와, 그날 아침 업계 규제 기관이 관련 발표를 했는지 가볍게 확인한 내용을 바탕으로 함. 지금은 메모를 쓸 때마다 추적 파일을 직접 올리고 뉴스도 직접 찾음. 이 일과를 가장 잘 개선하는 선택 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Upload the tracker documents to a Project's knowledge base once, so each note reads them as they were then.",
    "ko": "추적 문서를 프로젝트 지식 기반에 한 번 올려 상황 메모마다 올릴 당시의 내용을 읽게 하기"
   },
   {
    "t": "Use Research in the chat for the quick check of that morning's regulator announcements.",
    "ko": "그날 아침 규제 기관 발표를 가볍게 확인하는 일에도 채팅에서 연구 기능 쓰기"
   },
   {
    "t": "Connect Google Drive with a connector, so each note reads the tracker documents as they are now.",
    "ko": "커넥터로 Google Drive를 연결해 상황 메모마다 추적 문서의 지금 내용을 읽게 하기",
    "ok": true
   },
   {
    "t": "Save the tracker documents to memory each morning, so each note reads them as Claude recalls them.",
    "ko": "매일 아침 추적 문서를 메모리에 저장해 상황 메모마다 Claude가 기억한 내용으로 읽게 하기"
   },
   {
    "t": "Use web search in the chat for the quick check of that morning's regulator announcements.",
    "ko": "그날 아침 규제 기관 발표를 가볍게 확인하는 일에는 채팅의 웹 검색 쓰기",
    "ok": true
   }
  ],
  "hint": "자료가 얼마나 자주 바뀌는지와 확인이 얼마나 깊어야 하는지를 나눠 볼 것.",
  "explain": {
   "good": "추적 문서는 늘 같은 곳에 있고 하루에도 여러 번 바뀌므로 커넥터로 연결해 지금 내용을 읽게 하는 것이 맞음. 그날 아침 발표가 있는지 빠르게 확인하는 일은 채팅의 웹 검색으로 충분함.",
   "wrongs": [
    "<b>A:</b> <b>한 번 올린 파일</b>은 그 뒤에 바뀐 내용을 담지 못함. 하루에도 여러 번 바뀌는 문서는 금방 낡음.",
    "<b>B:</b> <b>연구 기능</b>은 여러 출처를 깊이 조사할 때 쓰는 기능임. 아침마다 하는 가벼운 확인에는 시간과 사용량만 더 듦.",
    "<b>D:</b> <b>메모리</b>는 문서 내용을 정확히 담아 두는 곳이 아님. 자주 바뀌는 자료를 매일 옮기는 수고도 그대로 남음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화"
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "3.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Ayesha, a regional marketing analyst, already has a Project whose instructions and knowledge base hold the audience, tone, and metric definitions for her monthly performance report. Two problems remain. Every month she spends an hour reformatting Claude's draft into the company's fixed Word report template, and last month two month-over-month percentages in the draft were slightly off. Which TWO additions BEST address the remaining problems? (Select TWO.)",
  "ko": "지역 마케팅 분석가 Ayesha에게는 월간 성과 보고서의 독자, 어조, 지표 정의를 지침과 지식 기반에 담은 프로젝트가 이미 있음. 남은 문제는 두 가지임. 매달 Claude의 초안을 회사의 고정된 Word 보고서 템플릿에 맞추느라 한 시간을 쓰고, 지난달에는 초안의 전월 대비 증감률 두 개가 조금씩 틀렸음. 남은 문제를 가장 잘 해결하는 추가 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Add a Skill that formats the draft into the company's Word report template the same way every month.",
    "ko": "회사의 Word 보고서 템플릿에 맞춰 매달 같은 방식으로 초안의 서식을 잡는 스킬 추가하기",
    "ok": true
   },
   {
    "t": "Add the Word template steps to memory, so Claude formats the draft into the report template every month.",
    "ko": "Word 템플릿 작업 단계를 메모리에 저장해 매달 Claude가 초안을 보고서 템플릿에 맞추게 하기"
   },
   {
    "t": "Have Claude estimate the month-over-month percentages in the draft and mark the ones it is unsure about.",
    "ko": "전월 대비 증감률을 초안 안에서 어림하게 하고 확신이 없는 수치에 표시하게 하기"
   },
   {
    "t": "Have Claude calculate the month-over-month percentages with code execution and show the formulas.",
    "ko": "전월 대비 증감률을 코드 실행으로 계산하고 계산식을 함께 보여 주게 하기",
    "ok": true
   },
   {
    "t": "Switch the Project to Opus, so both the template formatting and the percentages come out right every month.",
    "ko": "템플릿 서식과 증감률이 매달 모두 맞게 나오도록 프로젝트에서 쓰는 모델을 Opus로 바꾸기"
   }
  ],
  "hint": "남은 두 문제가 각각 절차의 문제인지, 계산의 문제인지 나눠 볼 것.",
  "explain": {
   "good": "정해진 Word 템플릿으로 서식을 잡는 일은 매번 같은 단계를 밟는 절차라 스킬이 맞음. 보고서 수치는 일반 답변으로는 그럴듯하게만 나올 수 있으므로 코드 실행으로 계산하고 계산식도 함께 받음. 배경과 기준은 이미 프로젝트가 맡고 있음.",
   "wrongs": [
    "<b>B:</b> 절차를 담는 곳이 <b>메모리</b>임. 매번 정확히 기억한다는 보장이 없어 반드시 지킬 절차는 스킬에 둠.",
    "<b>C:</b> 계산을 <b>글로 어림</b>하게 함. Claude가 확신 없는 수치에 표시해도 실제 계산을 한 것이 아님.",
    "<b>E:</b> <b>모델 등급</b>을 바꿔도 서식 절차가 고정되지 않고 계산 오류도 남음. 두 문제에는 각각 맞는 기능이 따로 있음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "3.2",
  "lvl": "실전",
  "q": "Matteo, a claims operations lead at the network's health plan, needs about 1,200 adjuster notes sorted into four fraud-risk levels using a clear written rubric. The notes are long and informal, and the signs the rubric describes are usually indirect, such as small inconsistencies across a claimant's statements. A wrongly low rating can let a costly fraudulent claim through without further review. Which model choice is MOST appropriate?",
  "ko": "병원 네트워크가 운영하는 건강보험 부문의 보상 운영 리드 Matteo는 손해사정사 메모 약 1,200건을 글로 정리된 분명한 기준표에 따라 사기 위험 네 단계로 분류해야 함. 메모는 길고 형식이 자유로우며, 기준표가 말하는 신호는 청구인 진술 사이의 작은 불일치처럼 대개 간접적으로 드러남. 위험도를 낮게 잘못 매기면 손해가 큰 사기 청구가 추가 검토 없이 통과될 수 있음. 가장 적절한 모델 선택은 무엇인가?",
  "opts": [
   {
    "t": "Use Haiku for the classification, since the rubric is clear and the volume is high, and spot-check a sample of the ratings.",
    "ko": "기준표가 분명하고 분량이 많으므로 Haiku로 분류하고 일부 결과만 표본으로 확인하기"
   },
   {
    "t": "Use Sonnet for the classification, since it is the everyday default for analysis and the rubric is clear and written down.",
    "ko": "분석 업무의 일상 기본값이고 기준표도 글로 분명히 정해져 있으므로 Sonnet으로 분류하기"
   },
   {
    "t": "Use Haiku for the classification first, then use Opus to recheck only the notes that Haiku rates as high risk.",
    "ko": "먼저 Haiku로 분류한 뒤 Haiku가 고위험으로 매긴 메모만 Opus로 다시 보기"
   },
   {
    "t": "Use Opus for the classification, since each note needs subtle reading even though the rubric is clear and the volume is high.",
    "ko": "기준표가 분명하고 분량이 많아도 메모마다 미묘하게 읽어야 하므로 Opus로 분류하기",
    "ok": true
   }
  ],
  "hint": "기준표가 분명한지보다 메모마다 어떤 읽기가 필요한지, 어떤 오류가 손해가 큰지 볼 것.",
  "explain": {
   "good": "기준표가 분명한 대량 분류라도 메모마다 간접적인 신호를 미묘하게 읽어야 하고, 위험도를 낮게 잘못 매기면 손해가 큼. 분량보다 판단의 성격이 우선이므로 Opus가 맞음.",
   "wrongs": [
    "<b>A:</b> <b>분량과 기준표</b>만 보고 빠른 등급을 고름. 미묘한 판단에서 잘못 분류하는 건이 늘고, 표본 확인으로는 놓친 건을 다 잡지 못함.",
    "<b>B:</b> <b>일상 기본값</b>을 근거로 고름. 간접적인 신호를 읽어야 하고 오류 비용이 큰 일이라 상위 등급이 맞음.",
    "<b>C:</b> Opus로 다시 보는 범위가 <b>고위험으로 매긴 메모만</b>임. 손해가 큰 오류는 위험도를 낮게 잘못 매긴 건이라 그대로 빠져나감."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "3.2",
  "lvl": "기초",
  "q": "Lena, an HR generalist, uses Sonnet at a high effort level to turn daily interview notes into short candidate summaries. The summaries are accurate and complete, but each one takes noticeably long to come back, and she processes many of them every afternoon. She has no complaints about quality and wants to keep the same level of detail. Which adjustment should Lena try FIRST?",
  "ko": "HR 담당자 Lena는 매일 면접 메모를 짧은 후보자 요약으로 바꾸는 데 Sonnet을 높은 노력 수준으로 쓰고 있음. 요약은 정확하고 빠진 것이 없는데, 하나하나 답이 오는 데 꽤 오래 걸리고 매일 오후에 여러 건을 처리함. 품질에는 불만이 없고 지금의 상세함을 유지하고 싶어 함. Lena가 가장 먼저 해 볼 조정은 무엇인가?",
  "opts": [
   {
    "t": "Lower the effort level on Sonnet for the candidate summaries, and check that the quality stays the same.",
    "ko": "후보자 요약에는 Sonnet의 노력 수준을 낮추고 품질이 그대로인지 확인하기",
    "ok": true
   },
   {
    "t": "Move the candidate summaries to Opus at a lower effort level, so they come back faster with the same quality.",
    "ko": "품질은 그대로 두고 더 빨리 받도록 후보자 요약을 Opus로 옮기고 노력 수준을 낮추기"
   },
   {
    "t": "Keep the high effort level on Sonnet, and split each afternoon's notes across several chats to speed them up.",
    "ko": "Sonnet의 높은 노력 수준은 그대로 두고 오후마다 메모를 여러 채팅에 나눠 처리하기"
   },
   {
    "t": "Move the candidate summaries to Haiku at the maximum effort level, so quality stays high and speed improves.",
    "ko": "품질은 유지하고 속도는 높이도록 후보자 요약을 Haiku로 옮기고 노력 수준을 최대로 두기"
   }
  ],
  "hint": "모델이 일에 맞는지 먼저 보고, 같은 모델 안에서 속도를 바꿀 수 있는 설정을 떠올릴 것.",
  "explain": {
   "good": "모델은 일에 맞고 품질도 충분함. 문제는 응답 속도이므로 모델을 바꾸기 전에 같은 모델에서 노력 수준부터 낮춰 봄. 노력 수준이 낮을수록 응답이 빠르고 사용 한도도 덜 씀.",
   "wrongs": [
    "<b>B:</b> <b>더 높은 등급</b>으로 옮김. Opus는 응답이 느리고 사용량이 많아 속도 문제를 키움.",
    "<b>C:</b> <b>높은 노력 수준</b>이라는 원인을 그대로 둠. 채팅을 나눠도 요청마다 드는 사고의 양은 줄지 않음.",
    "<b>D:</b> 모델을 바꾸면서 노력 수준은 <b>최대</b>로 올림. 노력 수준이 높을수록 응답이 오래 걸려 속도 문제가 남음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "3.2",
  "lvl": "실전",
  "q": "Gabriel, a pricing manager, asked Opus in a chat for a table of three competitors' current subscription prices. A sales rep says the prices in the draft changed earlier this year. Gabriel raised the effort level to maximum and asked again, and the new answer was more detailed but showed the same old prices. He needs the table for a pricing review tomorrow. What should Gabriel do next?",
  "ko": "가격 담당 매니저 Gabriel은 채팅에서 Opus에게 경쟁사 세 곳의 현재 구독 가격을 표로 정리해 달라고 했음. 영업 담당자는 초안의 가격이 올해 초에 바뀌었다고 말함. Gabriel이 노력 수준을 최대로 올려 다시 물었더니 답은 더 자세해졌는데도 같은 옛 가격이 나왔음. 내일 가격 검토 회의에 이 표가 필요함. Gabriel이 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Ask again on Fable at maximum effort, requesting each competitor's current price from its official pricing page with a source link.",
    "ko": "Fable과 최대 노력 수준으로 바꿔 다시 요청하고 경쟁사마다 공식 가격 페이지의 현재 가격을 출처 링크와 함께 받기"
   },
   {
    "t": "Ask again in a new chat without search, requesting each competitor's current price from its official pricing page with a source link.",
    "ko": "검색 없이 새 채팅에서 다시 요청하고 경쟁사마다 공식 가격 페이지의 현재 가격을 출처 링크와 함께 받기"
   },
   {
    "t": "Ask again with web search, requesting each competitor's current price from its official pricing page with a source link.",
    "ko": "웹 검색을 써서 다시 요청하고 경쟁사마다 공식 가격 페이지의 현재 가격을 출처 링크와 함께 받기",
    "ok": true
   },
   {
    "t": "Ask again in the same chat, telling Claude the prices are out of date and asking it to correct them from what it knows.",
    "ko": "같은 채팅에서 가격이 낡았다고 알리고 Claude가 아는 내용으로 고치게 하기"
   }
  ],
  "hint": "노력 수준을 올린 뒤에도 무엇이 그대로였는지 보고, 그 원인을 어떤 기능이 해결하는지 생각할 것.",
  "explain": {
   "good": "노력 수준을 올려도 같은 옛 가격이 나왔으므로 원인은 추론 깊이와 관계없는 최신 정보 부족임. 올해 바뀐 가격은 학습 기준 시점 이후의 정보일 수 있어 웹 검색으로 공식 페이지를 확인해야 함. 경쟁사 세 곳의 현재 가격을 확인하는 일은 웹 검색으로 충분함.",
   "wrongs": [
    "<b>A:</b> <b>모델 등급</b>을 올려도 학습 기준 시점 이후의 가격은 알 수 없음. 출처 링크를 요구해도 검색 없이는 확인된 링크가 아님.",
    "<b>B:</b> <b>검색 없이</b> 새 대화를 열면 대화만 바뀌고 정보는 그대로임. 공식 페이지를 직접 확인할 수 없음.",
    "<b>D:</b> <b>Claude가 아는 내용</b>에는 바뀐 가격이 없음. 같은 대화에서 고치라고 해도 최신 정보가 생기지 않음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정"
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "3.2",
  "lvl": "기초",
  "q": "Hye-jin, an analyst on a school district budget study, asked Sonnet to compute weighted average class sizes across 40 schools from an uploaded spreadsheet. Spot checks show several results are slightly off, although Claude's description of the method is correct. A colleague suggests switching to Opus and raising the effort level to maximum. The figures will go into a report for the school board. What should Hye-jin do?",
  "ko": "교육청 예산 연구를 맡은 분석가 Hye-jin은 올린 스프레드시트로 학교 40곳의 가중 평균 학급 규모를 Sonnet에게 계산하게 했음. 표본으로 확인해 보니 결과 몇 개가 조금씩 틀렸는데, Claude가 설명한 계산 방법은 맞았음. 동료는 Opus로 바꾸고 노력 수준을 최대로 올리자고 함. 이 수치는 교육위원회 보고서에 들어감. Hye-jin이 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Rerun the calculation on Opus at maximum effort on the uploaded spreadsheet, and ask for the formula alongside the results.",
    "ko": "올린 스프레드시트로 Opus와 최대 노력 수준을 써서 다시 계산하고 결과와 함께 계산식을 받기"
   },
   {
    "t": "Rerun the calculation with code execution on the uploaded spreadsheet, and ask for the formula alongside the results.",
    "ko": "올린 스프레드시트로 코드 실행을 써서 다시 계산하고 결과와 함께 계산식을 받기",
    "ok": true
   },
   {
    "t": "Rerun the calculation on Sonnet in a new chat on the uploaded spreadsheet, and ask it to double-check the results itself.",
    "ko": "새 채팅에서 올린 스프레드시트로 Sonnet에게 다시 계산하게 하고 결과를 스스로 다시 확인하게 하기"
   },
   {
    "t": "Keep the current results from the uploaded spreadsheet, and correct by hand only the schools the spot checks flagged.",
    "ko": "올린 스프레드시트로 나온 지금 결과를 그대로 두고 표본 확인에서 걸린 학교만 손으로 고치기"
   }
  ],
  "hint": "어떤 종류의 오류인지 보고, 그 오류를 실제로 없애는 기능이 무엇인지 생각할 것.",
  "explain": {
   "good": "방법 설명은 맞는데 숫자가 미묘하게 틀리는 것은 계산을 글로 만든 데서 오는 증상임. 모델 등급이나 노력 수준으로는 해결되지 않으므로 코드 실행으로 실제 계산하고 계산식도 함께 받음.",
   "wrongs": [
    "<b>A:</b> <b>모델 등급과 노력 수준</b>을 올려도 계산을 글로 하는 방식은 그대로임. 원인이 추론 깊이에 있지 않아 같은 문제가 남음.",
    "<b>C:</b> 새 대화에서 <b>Claude 스스로 다시 확인</b>해도 실제 계산을 실행한 것이 아님.",
    "<b>D:</b> 표본에서 걸린 학교만 고치면 <b>확인하지 않은 학교</b>의 오류는 그대로 남음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정"
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "3.3",
  "lvl": "실전",
  "q": "Selin, a communications manager, is drafting a crisis FAQ for a hospital network in her team's Project. Early in the chat, Claude misread the brief as a consumer marketing piece. Selin has corrected it three times, but each new draft drifts back to promotional language, and nothing in the chat is worth keeping. The Project's instructions and the approved fact sheet in its knowledge base are correct. What should Selin do next?",
  "ko": "커뮤니케이션 매니저 Selin은 팀 프로젝트에서 병원 네트워크의 위기 대응 FAQ 초안을 쓰고 있음. 채팅 초반에 Claude가 요청을 소비자 대상 마케팅 글로 잘못 읽었음. Selin이 세 번 바로잡았는데도 새 초안마다 홍보 문구로 돌아가고, 채팅에는 이어 갈 만한 내용이 없음. 프로젝트 지침과 지식 기반의 승인된 사실 자료는 맞음. Selin이 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Start a new chat in the same Project with a summary of this chat, so the earlier corrections carry over with the brief.",
    "ko": "앞선 수정이 요청 내용과 함께 이어지도록 이 채팅의 요약을 넣어 같은 프로젝트에서 새 채팅을 열기"
   },
   {
    "t": "Stay in this chat and correct the brief a fourth time in stronger words, so the earlier corrections carry over.",
    "ko": "앞선 수정이 이어지도록 이 채팅을 계속 쓰면서 더 강한 표현으로 네 번째 수정을 요청하기"
   },
   {
    "t": "Start a new chat outside the Project and paste the fact sheet and instructions again, so nothing from the Project carries over.",
    "ko": "프로젝트의 어떤 것도 이어지지 않도록 프로젝트 밖에서 새 채팅을 열고 사실 자료와 지침을 다시 붙여넣기"
   },
   {
    "t": "Start a new chat in the same Project and restate the FAQ brief clearly, since the instructions and fact sheet carry over.",
    "ko": "지침과 사실 자료는 그대로 이어지므로 같은 프로젝트에서 새 채팅을 열고 FAQ 요청 내용을 분명히 다시 쓰기",
    "ok": true
   }
  ],
  "hint": "이 대화에 이어 갈 만한 내용이 있는지, 프로젝트 설정에 문제가 있는지 볼 것.",
  "explain": {
   "good": "대화가 처음부터 잘못된 전제로 흘렀고, 세 번 고쳐도 되돌아가며, 이어 갈 내용도 없음. 이런 경우는 재시작이 맞음. 같은 프로젝트에서 새 대화를 열면 지침과 지식 기반은 그대로 적용됨.",
   "wrongs": [
    "<b>A:</b> 새 대화를 여는 것은 맞음. 그런데 <b>이 채팅의 요약</b>을 넣으면 잘못 읽은 전제도 함께 옮겨짐. 이어 갈 내용이 없을 때는 요약이 필요 없음.",
    "<b>B:</b> <b>같은 대화</b>에서 지시를 더 세게 반복함. 잘못된 전제가 계속 따라오고 대화만 길어짐.",
    "<b>C:</b> <b>프로젝트 밖</b>으로 나갈 이유가 없음. 지침과 사실 자료는 맞으므로 프로젝트 안의 새 대화에서 그대로 쓰면 됨."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정"
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "3.3",
  "lvl": "기초",
  "q": "Arjun, a management consultant, uses regular chats for many unrelated short tasks each week. In almost every chat he retypes the same facts: he writes for clients in the logistics industry, he prefers conclusions first, and he uses British spelling. Memory is turned on in his account, and he expects his client industries to change over the next year. Which approach BEST reduces this repetition?",
  "ko": "경영 컨설턴트 Arjun은 매주 서로 관련 없는 짧은 작업을 일반 채팅에서 여러 개 함. 거의 모든 채팅에서 같은 사실을 다시 입력함. 물류 업계 고객을 위해 글을 쓴다는 점, 결론을 먼저 쓰는 방식을 좋아한다는 점, 영국식 철자를 쓴다는 점임. 계정의 메모리는 켜져 있고, 내년에는 고객 업종이 바뀔 것으로 예상함. 이 반복을 가장 잘 줄이는 방법은 무엇인가?",
  "opts": [
   {
    "t": "Keep memory on so these preferences carry into his regular chats, and never review the saved entries once they look right.",
    "ko": "메모리를 켜 두어 이 선호가 일반 채팅으로 이어지게 하고, 한번 맞아 보이면 저장된 항목은 다시 검토하지 않기"
   },
   {
    "t": "Put these preferences in a Project's instructions so they carry into his regular chats outside that Project.",
    "ko": "이 선호를 프로젝트 지침에 넣어 그 프로젝트 밖의 일반 채팅에도 이어지게 하기"
   },
   {
    "t": "Keep memory on so these preferences carry into his regular chats, and review and edit the saved entries regularly.",
    "ko": "메모리를 켜 두어 이 선호가 일반 채팅으로 이어지게 하고, 저장된 항목을 정기적으로 검토하고 고치기",
    "ok": true
   },
   {
    "t": "Use incognito for his regular chats and paste these preferences in, so no saved entries can go out of date.",
    "ko": "저장된 항목이 낡지 않도록 일반 채팅 대신 시크릿 채팅을 쓰고 이 선호를 매번 붙여넣기"
   }
  ],
  "hint": "작업이 어디에서 이뤄지는지, 이어 주는 정보를 어떻게 관리해야 하는지 볼 것.",
  "explain": {
   "good": "여러 업무에 공통으로 필요한 선호와 역할 정보를 대화마다 다시 입력하고 있음. 메모리는 대화가 바뀌어도 이런 사실과 선호를 이어 줌. 메모리는 양보다 정확성이 중요해 정기적으로 검토하고 고침.",
   "wrongs": [
    "<b>A:</b> 메모리를 쓰는 것은 맞음. 그런데 <b>검토 없이 방치</b>하면 고객 업종이 바뀐 뒤에도 낡은 항목이 결과를 틀리게 만듦.",
    "<b>B:</b> <b>프로젝트 지침</b>은 그 프로젝트 안의 대화에만 적용됨. Arjun의 작업은 프로젝트 밖 일반 채팅에서 이뤄져 지침이 이어지지 않음.",
    "<b>D:</b> <b>시크릿 채팅</b>은 메모리를 쓰지 않아 매번 붙여넣는 수고가 그대로 남음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화"
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "3.3",
  "lvl": "실전",
  "q": "Beatriz, a legal operations specialist at a company on a Team plan, wants Claude to summarize a supplier contract that includes another company's confidential pricing, protected by a nondisclosure agreement. She plans to use an incognito chat and tells a colleague, \"Incognito chats aren't kept, so it's fine.\" The company's AI policy does not mention third-party confidential material. What should Beatriz do FIRST?",
  "ko": "Team 플랜을 쓰는 회사의 법무 운영 담당자 Beatriz는 비밀유지계약으로 보호되는 다른 회사의 기밀 가격이 담긴 공급 계약서를 Claude로 요약하려 함. 시크릿 채팅을 쓸 계획이고, 동료에게 \"시크릿 채팅은 남지 않으니 괜찮다\"고 말함. 회사의 AI 정책에는 제3자 기밀 자료에 관한 내용이 없음. Beatriz가 가장 먼저 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Confirm with the AI governance owner whether this contract may be used, before pasting it into any chat, incognito or not.",
    "ko": "어떤 채팅이든 붙여넣기 전에 이 계약서를 써도 되는지 AI 거버넌스 담당자에게 확인하기",
    "ok": true
   },
   {
    "t": "Confirm with the AI governance owner whether this contract may be used, after pasting it into an incognito chat to test the summary.",
    "ko": "시크릿 채팅에 계약서를 붙여넣어 요약을 시험해 본 뒤 써도 되는지 AI 거버넌스 담당자에게 확인하기"
   },
   {
    "t": "Decide this contract may be used without asking the governance owner, since an incognito chat keeps it out of history and memory.",
    "ko": "시크릿 채팅은 대화 기록과 메모리에서 빠지므로 거버넌스 담당자에게 묻지 않고 이 계약서를 써도 된다고 판단하기"
   },
   {
    "t": "Decide this contract may be used without asking the governance owner, if it is pasted into a chat with memory turned off.",
    "ko": "그 채팅의 메모리를 끄고 붙여넣는다면 거버넌스 담당자에게 묻지 않고 이 계약서를 써도 된다고 판단하기"
   }
  ],
  "hint": "시크릿 채팅이 정하는 것이 무엇이고, 데이터를 넣어도 되는지는 누가 정하는지 구분할 것.",
  "explain": {
   "good": "시크릿 채팅은 대화를 대화 기록과 메모리에서 뺄 뿐이고, 데이터는 전송되며 일정 기간 보관되고 Team 플랜에서는 조직 보관 정책을 따름. 넣어도 되는지는 정책으로 먼저 확인해야 하는데 정책에 해당 내용이 없으므로 거버넌스 담당자에게 물어야 함.",
   "wrongs": [
    "<b>B:</b> 확인하는 <b>시점</b>이 붙여넣은 뒤임. 기밀 자료가 이미 전송된 다음에 확인하면 되돌릴 수 없음.",
    "<b>C:</b> 판단 근거가 <b>시크릿 채팅</b>임. 시크릿 채팅은 기록과 메모리만 다루고 데이터는 전송되어 조직 보관 정책에 따라 보관되므로, 넣어도 되는지와는 별개임.",
    "<b>D:</b> 판단 근거가 <b>대화별 메모리 끄기</b>임. 메모리만 막을 뿐 대화 기록에도 남고, 넣어도 되는지는 여전히 확인되지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선"
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "4.1",
  "lvl": "실전",
  "q": "Dmitri, a bid manager in the engineering practice, extracted requirements from a city's maintenance RFP into a table with Claude. He then asked Claude to pressure-test the table. The result adds a new row: \"Local hiring record, implied by the evaluation criteria sheet, page 3, worth points,\" which the main RFP text never mentions. The proposal team meets tomorrow to assign sections. What should Dmitri do next?",
  "ko": "엔지니어링 부문의 입찰 매니저 드미트리가 시의 유지보수 제안요청서에서 Claude로 요구 사항 표를 추출했음. 이어서 Claude에게 표를 재점검하게 했더니 \"지역 고용 실적, 평가 기준표 3쪽에서 암시됨, 배점 있음\"이라는 새 행이 추가됨. 이 내용은 제안요청서 본문에는 없음. 제안팀은 내일 모여 담당 섹션을 나눔. 드미트리가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Ask Claude to confirm the row against the evaluation criteria sheet, then turn it into a clarifying question for the issuer.",
    "ko": "그 행을 평가 기준표와 대조해 확인하라고 Claude에게 요청한 뒤, 발주처에 보낼 확인 질문으로 바꾸기"
   },
   {
    "t": "Open the evaluation criteria sheet at the cited page to confirm the row, then turn it into a clarifying question for the issuer.",
    "ko": "인용된 쪽의 평가 기준표를 직접 열어 그 행을 확인한 뒤, 발주처에 보낼 확인 질문으로 바꾸기",
    "ok": true
   },
   {
    "t": "Delete the new row, since a requirement that does not appear in the main RFP text cannot affect how the bid is scored.",
    "ko": "제안요청서 본문에 없는 요구는 평가 점수에 영향을 줄 수 없으므로 새 행을 지우기"
   },
   {
    "t": "Open the evaluation criteria sheet at the cited page to confirm the row, then have Claude decide how local hiring should be counted.",
    "ko": "인용된 쪽의 평가 기준표를 직접 열어 그 행을 확인한 뒤, 지역 고용을 어떻게 셀지는 Claude가 정하게 하기"
   }
  ],
  "explain": {
   "good": "재점검 결과도 Claude가 만든 결과물이라 인용된 원문 위치를 직접 열어 대조한 뒤 써야 함. 확인된 암시 요구는 산정 기준이 원문에 없으므로 발주처에 물어 확정해야 함.",
   "wrongs": [
    "<b>A:</b> 확인하는 주체가 <b>Claude 자신</b>임. 재점검을 한 쪽이 다시 확인하는 것은 원문 대조를 대신하지 못함.",
    "<b>C:</b> 평가 기준표에만 있는 배점 항목은 본문에 없어도 점수에 영향을 줌. 숨은 요구를 놓친 제안서는 형식이 완벽해도 점수를 잃음.",
    "<b>D:</b> 산정 기준을 정하는 주체가 <b>Claude</b>임. 원문에 없는 기준을 채우면 근거 없는 요구 사항이 생김."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "새 행을 원문과 대조하는 사람이 누구인지, 그다음 기준을 누가 정하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "4.1",
  "lvl": "기초",
  "q": "Lin, a team lead in the market research practice, wants to improve how the team produces its monthly performance report. Three team members each wrote notes describing the process in their own words, and the team also keeps a work log with start and end times for every step. Lin plans to give Claude the notes and the log. Which request BEST fits this goal?",
  "ko": "시장조사 부문의 팀장 린이 팀의 월간 성과 보고 작성 방식을 개선하려 함. 팀원 세 명이 각자 자기 말로 절차를 적은 메모가 있고, 단계마다 시작과 끝 시각이 적힌 작업 기록도 있음. 린은 메모와 기록을 Claude에게 줄 계획임. 이 목표에 가장 잘 맞는 요청은 무엇인가?",
  "opts": [
   {
    "t": "Merge the notes into one step table, flag steps the notes describe differently, and have Claude estimate each step's time from the notes.",
    "ko": "메모를 단계 표 하나로 합치고, 메모끼리 다르게 적힌 단계를 표시하고, 단계별 시간은 메모를 보고 Claude가 추정하게 하기"
   },
   {
    "t": "Merge the notes into one step table, flag steps the notes describe differently, and compute step times from the work log with code execution.",
    "ko": "메모를 단계 표 하나로 합치고, 메모끼리 다르게 적힌 단계를 표시하고, 작업 기록에서 단계별 시간을 코드 실행으로 계산하게 하기",
    "ok": true
   },
   {
    "t": "Merge the notes into one step table, drop steps the notes describe differently, and compute step times from the work log with code execution.",
    "ko": "메모를 단계 표 하나로 합치고, 메모끼리 다르게 적힌 단계는 빼고, 작업 기록에서 단계별 시간을 코드 실행으로 계산하게 하기"
   },
   {
    "t": "Ask Claude which steps are usually slowest in monthly reporting at similar firms, and redesign those steps first.",
    "ko": "비슷한 회사의 월간 보고에서 보통 어느 단계가 가장 느린지 Claude에게 묻고 그 단계부터 다시 설계하기"
   }
  ],
  "explain": {
   "good": "메모끼리 다르게 적힌 단계는 사람마다 일하는 방식이 다르다는 신호라 표준화 후보로 드러내야 함. 단계별 시간은 기록이 있으므로 추정하지 말고 코드 실행으로 계산해야 병목을 측정값으로 확인할 수 있음.",
   "wrongs": [
    "<b>A:</b> 단계별 시간을 <b>메모로 추정</b>함. 기록이 있는데도 감에 기댄 숫자로 병목을 정하게 됨.",
    "<b>C:</b> 다르게 적힌 단계를 <b>빼 버림</b>. 표준화가 필요한 지점이라는 신호를 지워 개선 후보를 놓침.",
    "<b>D:</b> 다른 회사의 일반론으로 이 팀의 병목을 정함. 팀이 가진 메모와 기록을 쓰지 않음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "다르게 적힌 단계를 어떻게 다루는지, 시간을 무엇으로 내는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "4.1",
  "lvl": "실전",
  "q": "Beatriz, an operations manager for the city's adult education program, used Claude to synthesize a plan for improving student onboarding from checked requirements, research and calculation tables. One task reads: \"Connect the onboarding checklist to the internal ticketing system so four departments can use it daily.\" The ticketing system has no connector, and the owner column currently says \"Ops team, built as a Claude artifact.\" What is the MOST appropriate next step?",
  "ko": "시 평생교육 과정의 운영 매니저 베아트리스가 확인을 마친 요구 사항 표, 조사 표, 계산 결과 표로 Claude에게 학생 온보딩 개선 계획을 종합하게 했음. 과제 하나는 \"온보딩 점검표를 사내 티켓 시스템과 연결해 네 부서가 매일 쓰게 함\"임. 티켓 시스템에는 커넥터가 없고, 담당 칸에는 지금 \"운영팀, Claude 아티팩트로 구축\"이라고 적혀 있음. 다음 단계로 가장 적절한 것은 무엇인가?",
  "opts": [
   {
    "t": "Keep the ops team as the task's owner, giving Claude the requirements table and which departments use it and how often, so it can build the artifact.",
    "ko": "담당은 운영팀으로 두고, 요구 사항 표와 쓸 부서 및 빈도를 Claude에게 줘 아티팩트로 구축하게 하기"
   },
   {
    "t": "Make the development team the task's owner, handing over the requirements table, but only after the ops team launches an artifact for all four departments.",
    "ko": "그 과제의 담당을 개발 조직으로 바꾸고 요구 사항 표를 넘기되, 운영팀이 먼저 아티팩트를 네 부서에 내놓은 뒤에 하기"
   },
   {
    "t": "Remove the task from the plan entirely, since connecting internal systems is outside what a Claude-assisted plan should include.",
    "ko": "사내 시스템 연동은 Claude로 만든 계획이 다룰 범위가 아니므로 그 과제를 계획에서 아예 빼기"
   },
   {
    "t": "Make the development team the task's owner, handing over the requirements table, which departments use it and how often, and the decisions made.",
    "ko": "그 과제의 담당을 개발 조직으로 바꾸고, 요구 사항 표, 쓸 부서와 빈도, 확정한 결정 기록을 넘기기",
    "ok": true
   }
  ],
  "explain": {
   "good": "커넥터가 없는 사내 시스템 연동과 여러 부서가 매일 쓰는 도구의 운영은 개발 조직이 맡을 일임. 담당을 바꾸면서 요구 사항 표, 사용 부서와 빈도, 확정한 결정 기록을 함께 넘겨야 개발 조직이 바로 착수할 수 있음.",
   "wrongs": [
    "<b>A:</b> 구축 주체가 <b>운영팀과 Claude</b>로 남음. 연동, 운영, 보안 검토가 필요한 도구를 아티팩트로 만들려 함.",
    "<b>B:</b> 넘기는 <b>시점이 네 부서 배포 뒤</b>임. 운영과 보안 검토 없이 매일 쓰는 도구가 먼저 나감.",
    "<b>C:</b> 계획에 필요한 과제를 빼 버림. 시스템 구축이 들어가면 담당에 개발 조직을 넣으면 됨."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "과제를 누가 맡는지, 개발 조직에 넘기는 시점이 언제인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "4.1",
  "lvl": "기초",
  "multi": 2,
  "q": "Arjun, a strategy analyst, is building a market-entry plan for a logistics client over three days in a Claude Project. On day one he confirmed a requirements table with the client's COO. On day two he checked a research table against its sources. Today he will start the calculation stage in a new chat, and he expects to revise the research table once more later this week. Which TWO practices BEST fit this multi-day work? (Select TWO.)",
  "ko": "전략 분석가 아르준이 Claude 프로젝트에서 사흘에 걸쳐 물류 고객사의 시장 진출 계획을 만들고 있음. 첫날 고객사 COO와 요구 사항 표를 확정했고, 둘째 날 조사 표를 출처와 대조해 확인했음. 오늘은 새 채팅에서 계산 단계를 시작하고, 이번 주 안에 조사 표를 한 번 더 고칠 예정임. 여러 날에 걸친 이 작업에 가장 잘 맞는 방식 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "When a checked output is revised, upload the new version and delete the previous version from the Project knowledge.",
    "ko": "확인을 마친 결과물을 고치면 새 버전을 올리고 이전 버전은 프로젝트 지식 기반에서 지우기",
    "ok": true
   },
   {
    "t": "Rely on each new chat in the Project to recall the earlier conversations automatically, without saving any files.",
    "ko": "파일을 남기지 않고 프로젝트 안의 새 채팅이 이전 대화 내용을 자동으로 떠올려 주기를 기대하기"
   },
   {
    "t": "Upload each checked output, such as the requirements and research tables, to the Project knowledge so new chats can use them.",
    "ko": "요구 사항 표와 조사 표처럼 확인을 마친 결과물을 프로젝트 지식 기반에 올려 새 채팅에서도 쓰게 하기",
    "ok": true
   },
   {
    "t": "Upload each checked output and every unchecked draft to the Project knowledge so new chats can use all of the material.",
    "ko": "확인을 마친 결과물과 확인하지 않은 초안을 모두 프로젝트 지식 기반에 올려 새 채팅에서 전부 쓰게 하기"
   },
   {
    "t": "When a checked output is revised, upload the new version and keep the previous version in the Project knowledge for comparison.",
    "ko": "확인을 마친 결과물을 고치면 새 버전을 올리고 비교용으로 이전 버전도 프로젝트 지식 기반에 남기기"
   }
  ],
  "explain": {
   "good": "대화끼리 내용은 자동으로 공유되지 않으므로 확인을 마친 결과물을 지식 기반에 올려야 새 대화도 같은 근거에서 출발함. 결과물이 바뀌면 이전 버전을 지워야 옛 내용이 섞이지 않음.",
   "wrongs": [
    "<b>B:</b> 대화끼리 내용은 자동으로 이어지지 않음. 파일로 남기지 않으면 새 대화는 앞 단계 결과를 모름.",
    "<b>D:</b> 올리는 범위에 <b>확인하지 않은 초안</b>까지 들어감. 틀린 초안 내용이 다음 단계의 근거로 섞임.",
    "<b>E:</b> <b>이전 버전을 남겨</b> 두면 새 대화가 옛 조사 표를 참조할 수 있음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "지식 기반에 무엇을 올리고, 고친 뒤 이전 버전을 어떻게 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "4.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Naomi, an HR operations lead, is mapping the new-hire onboarding paperwork before using Claude. The steps are: extract new-hire details from the HR system export, check required documents against a checklist, write a welcome message, confirm that the compensation matches the approved offer, and send the signed offer letter. Which TWO step classifications are MOST appropriate? (Select TWO.)",
  "ko": "인사 운영 리드 나오미가 Claude를 쓰기 전에 신규 입사자 온보딩 서류 업무를 단계별로 나누고 있음. 단계는 인사 시스템 내보내기 파일에서 입사자 정보 뽑기, 점검표로 필수 서류 누락 대조, 환영 메시지 작성, 보상 금액이 승인안과 일치하는지 확인, 서명된 처우 제안서 발송임. 가장 적절한 단계 분류 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Compensation check: Claude does this step with code execution and confirms the amount matches the approved offer with no review.",
    "ko": "보상 금액 확인: Claude가 코드 실행으로 이 단계를 맡아, 검토 없이 금액이 승인안과 맞는지 확정함"
   },
   {
    "t": "Welcome message: Claude drafts it, and the hiring team lead personalizes and approves it before it goes out.",
    "ko": "환영 메시지: Claude가 초안을 쓰고, 채용 팀장이 개인에 맞게 고치고 승인한 뒤 내보냄",
    "ok": true
   },
   {
    "t": "Compensation check: the HR director does this step and confirms the amount matches the approved offer before it goes out.",
    "ko": "보상 금액 확인: 인사 책임자가 이 단계를 맡아, 제안서가 나가기 전에 금액이 승인안과 맞는지 확인함",
    "ok": true
   },
   {
    "t": "Welcome message: Claude drafts it and sends it out directly, and the hiring team lead reviews it after it goes out.",
    "ko": "환영 메시지: Claude가 초안을 써서 바로 보내고, 채용 팀장은 나간 뒤에 검토함"
   },
   {
    "t": "Extracting details: the HR director does this step by hand before it goes out, since every step affects a new hire.",
    "ko": "입사자 정보 뽑기: 모든 단계가 신규 입사자에게 영향을 주므로 인사 책임자가 이 단계를 직접 손으로 함"
   }
  ],
  "explain": {
   "good": "환영 메시지는 첫인상이 걸리고 개인화 판단이 필요해 Claude 초안에 팀장 검토를 붙이는 사람 검토 단계임. 보상 금액 확인은 오류 비용이 높고 되돌리기 어려우며 책임이 걸려 사람 유지 단계임.",
   "wrongs": [
    "<b>A:</b> 계산은 코드 실행으로 할 수 있어도 <b>검토 없이 확정</b>함. 승인안과 맞는지 확인하는 책임은 사람에게 있음.",
    "<b>D:</b> 팀장 검토 시점이 <b>발송 뒤</b>임. 개인화 판단이 필요한 첫 메시지가 확인 없이 나감.",
    "<b>E:</b> 되돌릴 수 있고 기계적인 추출까지 사람이 손으로 함. 도입 효과가 없고 사람의 시간이 낭비됨."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "단계마다 되돌릴 수 있는지, 손해가 큰지, 사람의 판단이 필요한지 따로 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "4.2",
  "lvl": "기초",
  "q": "Owen, a finance process designer, is redesigning travel expense claims. In the new flow, Claude extracts receipt items, checks them against the travel policy, calculates totals, and drafts explanations for over-limit items. Step 5, approval or rejection before submission to finance, is written in the design document only as \"human review.\" What should Owen add to make step 5 a working review gate?",
  "ko": "재무 절차 설계 담당 오웬이 출장 경비 정산을 다시 설계하고 있음. 새 흐름에서 Claude는 영수증 항목 추출, 출장 규정 대조, 합계 계산, 한도 초과 항목의 설명 초안 작성을 맡음. 재무팀 제출 전 승인 또는 반려를 하는 5단계는 설계 문서에 \"사람 검토\"라고만 적혀 있음. 5단계를 실제로 작동하는 검토 관문으로 만들려면 오웬이 무엇을 더해야 하는가?",
  "opts": [
   {
    "t": "Name Claude as the reviewer, state that it checks over-limit items and amounts, and place the check before submission to finance.",
    "ko": "검토자를 Claude로 정하고, 한도 초과 항목과 금액을 확인한다고 적고, 재무팀 제출 전에 확인하도록 두기"
   },
   {
    "t": "Keep the wording \"human review\" as it is, since leaving the reviewer open lets whoever is free that day handle approvals.",
    "ko": "검토자를 정해 두지 않으면 그날 시간 되는 사람이 승인할 수 있으므로 \"사람 검토\" 문구를 그대로 두기"
   },
   {
    "t": "Name the team lead as the reviewer, state that they check over-limit items and amounts, and place the check after submission to finance.",
    "ko": "검토자를 팀장으로 정하고, 한도 초과 항목과 금액을 확인한다고 적고, 재무팀 제출 뒤에 확인하도록 두기"
   },
   {
    "t": "Name the team lead as the reviewer, state that they check over-limit items and amounts, and place the check before submission to finance.",
    "ko": "검토자를 팀장으로 정하고, 한도 초과 항목과 금액을 확인한다고 적고, 재무팀 제출 전에 확인하도록 두기",
    "ok": true
   }
  ],
  "explain": {
   "good": "검토 관문은 누가(책임 있는 역할), 무엇을(확인할 위험), 언제(다음 단계 전) 확인하는지 정해야 성립함. 승인과 반려는 책임이 걸린 결정이므로 팀장이 초과 항목과 금액을 제출 전에 확인하도록 적어야 함.",
   "wrongs": [
    "<b>A:</b> 검토자가 <b>Claude</b>임. 같은 모델의 자기 점검은 책임 있는 확인이 아니고, 승인 책임은 사람에게 있음.",
    "<b>B:</b> 담당자와 확인 항목이 빠진 단계는 관문이 아님. 바쁜 날 가장 먼저 생략됨.",
    "<b>C:</b> 확인 시점이 <b>제출 뒤</b>임. 승인 관문은 다음 단계로 넘어가기 전에 있어야 함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "누가, 무엇을, 언제 확인하는지 세 가지가 모두 맞는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "4.2",
  "lvl": "실전",
  "q": "The city's HR team uses Claude to turn incident reports into factual timelines, and an HR partner checks each timeline. After 30 timelines with no factual errors, Gareth, an HR manager, proposes the next step: Claude would also draft the resulting disciplinary notices and send them to the employees involved, since it already knows each case so well. What is the MOST appropriate response?",
  "ko": "시 인사팀이 Claude로 사건 보고서를 사실 위주의 시간순 정리로 만들고, 인사 담당자가 정리마다 확인함. 정리 30건에 사실 오류가 없자 인사 매니저 개러스가 다음 단계를 제안함. Claude가 사건을 이미 잘 알고 있으니 그에 따른 징계 통보문도 쓰고 해당 직원에게 직접 보내게 하자는 것임. 가장 적절한 대응은 무엇인가?",
  "opts": [
   {
    "t": "Stop using Claude for the timelines too, since any AI involvement near disciplinary matters is unacceptable for the team.",
    "ko": "징계 관련 업무 근처에 AI가 들어가는 것은 팀이 받아들일 수 없으므로 시간순 정리에도 Claude 사용을 중단하기"
   },
   {
    "t": "Keep Claude on the timelines, and let it write and send the disciplinary notices too, since its 30 timelines were accurate.",
    "ko": "Claude는 계속 시간순 정리를 맡고, 정리 30건이 정확했으니 징계 통보문 작성과 발송도 맡기기"
   },
   {
    "t": "Keep Claude on the timelines, and let it write and send the disciplinary notices once its own review finds no problems.",
    "ko": "Claude는 계속 시간순 정리를 맡고, Claude 스스로 점검해 문제가 없으면 징계 통보문을 쓰고 보내게 하기"
   },
   {
    "t": "Keep Claude on the timelines, and keep deciding, writing and delivering the disciplinary notices with the HR manager.",
    "ko": "Claude는 계속 시간순 정리를 맡고, 징계 통보의 결정, 작성, 전달은 인사 매니저가 맡게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "징계 통보는 사람의 판단과 공감이 결과의 핵심이고, 보낸 뒤 되돌리기 어려우며 책임이 걸린 단계임. 시간순 정리가 정확했다는 사실은 이 단계의 위험을 낮추지 않으므로 통보는 인사 매니저가 맡아야 함.",
   "wrongs": [
    "<b>A:</b> 담당자가 확인하며 잘 돌아가던 정리 단계까지 버림. 위험은 통보 단계에만 있음.",
    "<b>B:</b> 통보 단계를 <b>정리 단계의 성과</b>로 판단함. 앞 단계의 정확도가 다음 단계의 위험을 낮추지 않는 후광 위임임.",
    "<b>C:</b> 사람의 판단 대신 <b>Claude의 자기 점검</b>을 관문으로 둠. 공감과 책임이 걸린 결정을 자기 점검이 대신하지 못함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "새로 맡기려는 단계에 사람의 판단과 공감이 필요한지, 앞 단계 성과가 근거가 되는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "4.2",
  "lvl": "기초",
  "q": "In the retailer's protection plan team, claims staff still copy plan numbers, incident dates and claim amounts by hand from scanned claim forms into a spreadsheet. A claims adjuster then decides whether and how much to pay. Errors in copying are easy to spot and fix before the adjuster's review. Moana, the claims manager, asks where Claude fits best in this workflow. Which plan is MOST appropriate?",
  "ko": "보증 연장 서비스 팀의 보상 직원들은 아직도 스캔한 청구서에서 가입 번호, 사고 일자, 청구 금액을 손으로 스프레드시트에 옮겨 적음. 그다음 보상 담당자가 지급 여부와 금액을 결정함. 옮겨 적을 때 생긴 오류는 담당자 검토 전에 쉽게 찾아 고칠 수 있음. 보상 매니저 모아나가 이 흐름에서 Claude가 가장 잘 맞는 곳이 어디인지 물음. 가장 적절한 계획은 무엇인가?",
  "opts": [
   {
    "t": "Have Claude extract the plan numbers, dates and amounts from the forms, and let it make the payment decision for small claims.",
    "ko": "청구서에서 가입 번호, 일자, 금액을 Claude가 뽑게 하고, 소액 청구는 지급 결정도 Claude가 하게 하기"
   },
   {
    "t": "Have Claude extract the fields, decide payments and notify customers, with the adjuster reviewing a monthly sample afterward.",
    "ko": "Claude가 항목 추출, 지급 결정, 고객 통지까지 하고, 보상 담당자는 매달 일부를 골라 사후 검토하기"
   },
   {
    "t": "Have Claude extract the plan numbers, dates and amounts from the forms, and keep the payment decision with the claims adjuster.",
    "ko": "청구서에서 가입 번호, 일자, 금액을 Claude가 뽑게 하고, 지급 결정은 보상 담당자가 맡게 하기",
    "ok": true
   },
   {
    "t": "Have staff keep extracting the plan numbers, dates and amounts by hand, and keep the payment decision with the claims adjuster.",
    "ko": "가입 번호, 일자, 금액은 직원이 계속 손으로 옮기고, 지급 결정은 보상 담당자가 맡게 하기"
   }
  ],
  "explain": {
   "good": "양식에서 항목을 뽑는 일은 기계적이고 담당자 검토 전에 고칠 수 있어 AI 실행 단계에 맞음. 지급 결정은 금액과 고객 관계가 걸리고 책임이 따르는 결정이라 보상 담당자가 맡아야 함.",
   "wrongs": [
    "<b>A:</b> 소액이라도 <b>지급 결정</b>은 금액 확정과 책임이 걸린 단계라 Claude에게 넘길 수 없음.",
    "<b>B:</b> 결정과 고객 통지까지 맡기고 확인은 사후 표본뿐임. 되돌리기 어려운 단계의 책임이 사라짐.",
    "<b>D:</b> 되돌릴 수 있고 기계적인 추출을 <b>계속 손으로</b> 함. 도입 효과가 없고 사람의 시간이 낭비됨."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "어느 단계가 기계적이고 되돌릴 수 있는지, 어느 단계에 책임이 걸리는지 나눠 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "4.3",
  "lvl": "실전",
  "q": "Priscilla, a legal operations coordinator, walked through one cycle of the weekly contract status report and logged each manual step: pasting the clause-naming glossary into the chat, 3 minutes; uploading this week's contract tracker export, 2 minutes; rewriting the summary into a \"risks and next actions\" layout, 6 minutes; aligning three paralegals' differently formatted reports into one, 18 minutes. Which change should she make FIRST?",
  "ko": "법무 운영 코디네이터 프리실라가 주간 계약 현황 보고를 한 회차 직접 돌며 손으로 하는 단계를 기록했음. 조항 명칭 용어집을 채팅에 붙여넣기 3분, 이번 주 계약 관리표 내보내기 파일 올리기 2분, 요약을 \"위험과 다음 조치\" 구성으로 고쳐 쓰기 6분, 형식이 서로 다른 법무 보조 세 명의 보고서를 하나로 맞추기 18분임. 가장 먼저 해야 할 변경은 무엇인가?",
  "opts": [
   {
    "t": "Create one shared report-format Skill for all three paralegals, since aligning their different formats takes the most time.",
    "ko": "형식이 서로 다른 보고서를 맞추는 데 시간이 가장 많이 들므로 법무 보조 세 명이 함께 쓰는 공유 보고서 서식 스킬 하나를 만들기",
    "ok": true
   },
   {
    "t": "Switch all three paralegals to the most capable model, since better drafts will need less format alignment each week.",
    "ko": "초안이 좋아지면 매주 형식 맞추기가 줄어들 것이므로 세 명 모두 가장 강력한 모델로 바꾸기"
   },
   {
    "t": "Add the report format as one line in the Project instructions for all three paralegals, since aligning formats takes the most time.",
    "ko": "형식 맞추기에 시간이 가장 많이 들므로 보고서 형식을 세 명이 쓰는 프로젝트 지침에 한 줄로 넣기"
   },
   {
    "t": "Create one shared knowledge file from this week's tracker export for all three paralegals, since uploading it takes time every week.",
    "ko": "올리는 데 매주 시간이 들므로 이번 주 계약 관리표 내보내기 파일로 세 명이 함께 쓰는 지식 파일 하나를 만들기"
   }
  ],
  "explain": {
   "good": "개선 후보의 우선순위 근거는 시간 열이고, 가장 큰 18분은 사람마다 형식이 다른 편차에서 생김. 여러 단계로 된 서식 절차를 공유 스킬로 만들어 세 명이 모두 쓰면 그 원인이 직접 사라짐.",
   "wrongs": [
    "<b>B:</b> 형식 편차는 모델 등급과 관계없음. 초안 품질이 올라가도 세 사람의 형식은 여전히 다를 수 있음.",
    "<b>C:</b> 담는 곳이 <b>지침 한 줄</b>임. 여러 단계 서식 절차를 한 줄로 줄이면 단계가 사라져 형식 편차가 남음.",
    "<b>D:</b> 매주 바뀌는 <b>그 회차의 입력</b>은 설정으로 옮길 대상이 아님. 시간도 가장 작은 단계임."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "어느 단계가 가장 오래 걸리는지, 그 마찰을 어떤 설정이 직접 없애는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "4.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Mateo built his sales team's client onboarding workflow: a Claude Project with instructions and knowledge files, a formatting Skill he created and shared with the team, a Google Drive connector for client folders, and a review gate where he approves every welcome pack. He is moving to another team next week, and Keisha will own and run the workflow from then on. Which TWO items should Mateo hand over to Keisha? (Select TWO.)",
  "ko": "마테오가 영업팀의 고객 온보딩 업무 흐름을 만들었음. 지침과 지식 파일이 있는 Claude 프로젝트, 직접 만들어 팀에 공유한 서식 스킬, 고객 폴더용 구글 드라이브 커넥터, 그리고 모든 환영 자료를 마테오가 승인하는 검토 관문으로 되어 있음. 마테오는 다음 주 다른 팀으로 옮기고, 그 뒤로는 케이샤가 이 흐름을 소유하고 운영함. 마테오가 케이샤에게 넘겨야 할 것 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "A promise that he will stay the review-gate approver from his new team, so the gate does not need to change.",
    "ko": "새 팀에서도 자신이 검토 관문의 승인자로 남겠다는 약속. 그러면 관문을 바꿀 필요가 없기 때문"
   },
   {
    "t": "A list of the connectors she must reconnect with her own account, because connector sign-in is done separately by each person.",
    "ko": "케이샤가 자기 계정으로 다시 연결해야 할 커넥터 목록. 커넥터 인증은 사람마다 따로 하기 때문",
    "ok": true
   },
   {
    "t": "A list of the connectors with his own sign-in details, because she can then keep using his account for each connector.",
    "ko": "마테오 자신의 로그인 정보가 담긴 커넥터 목록. 그러면 케이샤가 커넥터마다 그의 계정을 계속 쓸 수 있기 때문"
   },
   {
    "t": "Nothing for the Skill, because a Skill that was shared with her can be edited by her whenever the procedure needs changing.",
    "ko": "스킬은 넘길 것이 없음. 공유받은 스킬은 절차를 고쳐야 할 때 받은 사람이 언제든 고칠 수 있기 때문"
   },
   {
    "t": "The Skill's source file, because a Skill shared with her cannot be edited by her when the procedure needs changing.",
    "ko": "스킬 원본 파일. 공유받은 스킬은 절차를 고쳐야 할 때 받은 사람이 고칠 수 없기 때문",
    "ok": true
   }
  ],
  "explain": {
   "good": "공유받은 스킬은 받은 사람이 고칠 수 없으므로 새 담당자가 흐름을 소유하려면 스킬 원본 파일이 필요함. 커넥터 인증은 사람마다 따로 하므로 다시 연결할 커넥터 목록을 넘겨 케이샤 계정으로 연결하게 해야 함.",
   "wrongs": [
    "<b>A:</b> 떠나는 사람이 관문 승인자로 남으면 흐름이 넘어가지 않음. 검토 관문의 담당자를 새로 정해야 함.",
    "<b>C:</b> 인증을 <b>마테오 계정</b>으로 이어 쓰게 함. 커넥터 인증은 사람마다 따로 하고, 계정 정보를 넘기는 것도 맞지 않음.",
    "<b>D:</b> 공유받은 스킬을 <b>받은 사람이 고칠 수 있다</b>는 전제가 틀림. 원본 파일이 없으면 절차를 고칠 수 없음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "스킬과 커넥터가 사람 사이에서 어떻게 넘어가는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "4.3",
  "lvl": "기초",
  "q": "A marketing team set a goal of cutting its weekly campaign report from about 40 minutes to under 15 minutes without more review comments. After the team added a knowledge file and a shared format Skill, the last three cycles averaged 9 minutes, and review comments did not increase. Felipe, an analyst, now wants to keep tuning prompts to reach 5 minutes. What should the team do next?",
  "ko": "마케팅팀이 검토 지적을 늘리지 않으면서 주간 캠페인 보고 시간을 약 40분에서 15분 미만으로 줄이는 목표를 세웠음. 지식 파일과 공유 서식 스킬을 넣은 뒤 최근 세 회차 평균이 9분이었고 검토 지적도 늘지 않았음. 분석가 펠리페는 5분까지 줄이려고 프롬프트를 계속 조정하고 싶어 함. 팀이 다음으로 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Restart the whole improvement process with a new backlog, since a faster report always means a better report for the team.",
    "ko": "보고가 빨라지면 언제나 더 좋은 보고이므로 새 개선 후보 목록으로 개선 과정을 처음부터 다시 시작하기"
   },
   {
    "t": "Keep tuning toward five minutes, make each new version the team default right away, and keep a person checking the final report.",
    "ko": "5분을 향해 계속 조정하고, 새 버전을 바로바로 팀 기본 방식으로 바꾸고, 최종 보고서는 계속 사람이 확인하기"
   },
   {
    "t": "Stop tuning since the goal is met, make the current setup the team default, and keep a person checking the final report.",
    "ko": "목표에 도달했으니 조정을 멈추고, 지금 설정을 팀 기본 방식으로 확정하고, 최종 보고서는 계속 사람이 확인하기",
    "ok": true
   },
   {
    "t": "Stop tuning since the goal is met, make the current setup the team default, and drop the person checking the final report.",
    "ko": "목표에 도달했으니 조정을 멈추고, 지금 설정을 팀 기본 방식으로 확정하고, 최종 보고서의 사람 확인은 없애기"
   }
  ],
  "explain": {
   "good": "지표를 먼저 정한 이유는 멈출 시점을 알기 위해서이고, 목표를 달성한 뒤의 추가 조정은 그 자체로 반복 수고가 됨. 효과가 확인된 설정은 기본으로 확정하되 최종 보고서의 사람 확인은 계속 남겨야 함.",
   "wrongs": [
    "<b>A:</b> 목표를 달성한 흐름을 처음부터 다시 엶. 속도만으로 품질을 판단하는 전제도 틀림.",
    "<b>B:</b> 목표를 넘겨서도 <b>계속 조정</b>하고 새 버전을 병행 비교 없이 바로 기본으로 바꿈. 수고와 위험이 함께 늘어남.",
    "<b>D:</b> 확정은 맞지만 <b>최종 확인을 없앰</b>. 계산 결과와 최종 보고서는 설정을 바꾼 뒤에도 사람이 확인해야 함."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "목표 지표에 도달했을 때 멈추는지, 사람 확인이 남는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "4.4",
  "lvl": "실전",
  "q": "A compliance officer is reviewing how the procurement team uses Claude in vendor due diligence. She asks Tobias, the procurement lead, one question: \"What actually controls this process?\" In the workflow, Claude drafts findings from vendor documents, analysts check each finding against the source and approve it, approvals are logged, and personal data is de-identified under company policy before upload. Which answer is MOST appropriate?",
  "ko": "준법 담당자가 구매팀이 공급업체 실사에 Claude를 쓰는 방식을 검토하면서 구매 리드 토비아스에게 \"이 과정을 실제로 통제하는 건 무엇인가요?\"라고 물음. 흐름에서 Claude는 공급업체 문서로 검토 의견 초안을 쓰고, 분석가가 의견마다 원문과 대조해 승인하며, 승인 기록이 남고, 개인 정보는 회사 정책에 따라 올리기 전에 비식별 처리됨. 가장 적절한 답은 무엇인가?",
  "opts": [
   {
    "t": "Explain that Claude drafts each finding and checks it against the source document itself, and that personal data is de-identified first.",
    "ko": "Claude가 초안을 쓰고 의견마다 원문과 직접 대조하며, 개인 정보는 먼저 비식별 처리한다고 설명하기"
   },
   {
    "t": "Explain that Claude only drafts, that analysts check each finding against the source and approve it, and that personal data is de-identified.",
    "ko": "Claude는 초안만 쓰고, 분석가가 의견마다 원문과 대조해 승인하며, 개인 정보는 먼저 비식별 처리한다고 설명하기",
    "ok": true
   },
   {
    "t": "Explain that Claude only drafts, that analysts approve each finding, and that Claude has been instructed not to keep any vendor data afterward.",
    "ko": "Claude는 초안만 쓰고, 분석가가 의견마다 승인하며, 공급업체 데이터를 보관하지 말라고 Claude에게 지시했다고 설명하기"
   },
   {
    "t": "Present the time savings and accuracy from the three best weeks of the pilot as evidence that the process is under control.",
    "ko": "과정이 통제되고 있다는 증거로 시범 운영에서 가장 좋았던 3주의 시간 절감과 정확도를 제시하기"
   }
  ],
  "explain": {
   "good": "위험과 준법 담당은 무엇이 통제되는지를 묻는 청중이라 사람 검토와 승인, 데이터 처리 방식 같은 실제 절차를 설명해야 함. 이 흐름에는 분석가의 원문 대조와 승인, 비식별 처리가 실제로 있으므로 그것을 말하면 됨.",
   "wrongs": [
    "<b>A:</b> 원문과 대조하는 주체가 <b>Claude</b>로 바뀜. 실제 흐름과 다르고 자기 점검은 통제가 아님.",
    "<b>C:</b> 데이터 통제로 <b>Claude에게 준 지시</b>를 듦. 보관하지 말라는 지시는 통제 장치가 아님.",
    "<b>D:</b> 골라낸 기간의 성과는 전체를 대표하지 않고, 성과 수치는 통제 구조에 대한 답도 아님."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "통제로 든 것이 실제 사람의 절차인지, Claude에게 준 지시인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "4.4",
  "lvl": "실전",
  "q": "Sunita, an HR manager, wants budget to expand a Claude-assisted job description workflow in which Claude drafts descriptions and recruiters edit and approve them. The approver is the finance director of another division, who has little experience with AI tools and asks only: \"Can we trust it?\" A six-week pilot measured editing time and how often drafts needed major changes. Which explanation is MOST appropriate?",
  "ko": "인사 매니저 수니타가 Claude가 직무 기술서 초안을 쓰고 채용 담당자가 고쳐 승인하는 흐름을 넓히려고 예산을 요청함. 결재권자는 다른 사업부의 재무 이사로, AI 도구 경험이 거의 없고 \"믿고 맡겨도 되나요?\"라고만 물음. 6주 시범 운영에서 수정 시간과 초안을 크게 고쳐야 했던 빈도를 측정했음. 가장 적절한 설명은 무엇인가?",
  "opts": [
   {
    "t": "Give the director the same technical detail on prompts, Skills and model settings that the recruiting leads received in training.",
    "ko": "채용 리드들이 교육에서 받은 프롬프트, 스킬, 모델 설정에 대한 기술 세부를 재무 이사에게도 그대로 주기"
   },
   {
    "t": "In plain terms, explain what Claude does reliably and where recruiters check, leaving out what it struggles with to keep it simple.",
    "ko": "전문 용어 없이 Claude가 믿을 만하게 하는 일과 채용 담당자가 확인하는 지점만 설명하고, 간단하게 하려고 어려워하는 일은 빼기"
   },
   {
    "t": "In plain terms, explain what Claude does reliably, what it struggles with, where recruiters check, and the measured pilot results.",
    "ko": "전문 용어 없이 Claude가 믿을 만하게 하는 일, 어려워하는 일, 채용 담당자가 확인하는 지점, 시범 운영 측정 결과를 설명하기",
    "ok": true
   },
   {
    "t": "In plain terms, explain what Claude does reliably, what it struggles with, and that the drafts no longer need a recruiter's check.",
    "ko": "전문 용어 없이 Claude가 믿을 만하게 하는 일과 어려워하는 일을 설명하고, 이제 초안에 채용 담당자 확인이 필요 없다고 하기"
   }
  ],
  "explain": {
   "good": "AI 이해도가 낮은 결재권자에게는 전문 용어 없이 잘하는 일과 어려운 일, 사람이 확인하는 지점, 현실적인 성과 범위를 함께 말해야 함. 측정된 결과가 있으므로 그것으로 과장과 과소평가를 모두 피할 수 있음.",
   "wrongs": [
    "<b>A:</b> 청중마다 관심사가 다름. 기술 세부는 결재권자가 묻는 신뢰 여부에 답하지 못함.",
    "<b>B:</b> <b>어려워하는 일을 뺌</b>. 한계가 드러나는 순간 설명 전체를 의심받음.",
    "<b>D:</b> 사람 확인이 <b>필요 없다</b>고 말함. 실제 흐름과 다른 과장이고 첫 실수에서 신뢰를 잃음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "한계와 사람 확인 지점이 모두 들어 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "4.1",
  "lvl": "실전",
  "q": "Hamid, a strategy analyst, ran a Research task on how three mobile payment providers changed their merchant fees over the past three months. The result is a table with change dates, descriptions and source links. Two rows are marked \"single source\" because each relies on one trade article. The fee comparison will go into a cost-cutting proposal for the finance committee. What should Hamid do next?",
  "ko": "전략 분석가 하미드가 모바일 간편결제 3사가 최근 3개월 동안 가맹점 수수료를 어떻게 바꿨는지 연구 기능으로 조사했음. 결과는 변경 일자, 변경 내용, 출처 링크가 있는 표이고, 두 행은 업계 기사 한 건에만 기대고 있어 \"단일 출처\"로 표시됨. 이 수수료 비교는 재무위원회에 낼 비용 절감 제안서에 들어감. 하미드가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Open the cited sources to check each key claim, and treat the single-source rows as confirmed since a trade article is cited for each.",
    "ko": "인용된 출처를 열어 핵심 주장마다 대조하고, 단일 출처 행은 업계 기사가 인용되어 있으므로 확인된 것으로 보기"
   },
   {
    "t": "Open the cited sources to check each key claim, and confirm the single-source rows against official notices or mark them unconfirmed.",
    "ko": "인용된 출처를 열어 핵심 주장마다 대조하고, 단일 출처 행은 공식 공지로 확인하거나 미확인으로 표시하기",
    "ok": true
   },
   {
    "t": "Remove every fee figure from the proposal, since research results can contain errors and the committee needs only the general direction.",
    "ko": "조사 결과에는 오류가 있을 수 있고 위원회에는 큰 방향만 필요하므로 제안서에서 수수료 수치를 모두 빼기"
   },
   {
    "t": "Ask Claude to check each key claim against its cited sources, and to mark the single-source rows as confirmed if they agree.",
    "ko": "핵심 주장마다 인용 출처와 대조하라고 Claude에게 요청하고, 서로 맞으면 단일 출처 행도 확인됨으로 표시하게 하기"
   }
  ],
  "explain": {
   "good": "연구 결과는 핵심 주장마다 사람이 출처를 열어 대조한 뒤 계획에 반영해야 함. 출처가 기사 한 건뿐인 항목은 공식 공지 같은 더 나은 출처로 확인하거나, 확인되지 않으면 미확인으로 표시해야 위원회가 근거의 강도를 알 수 있음.",
   "wrongs": [
    "<b>A:</b> 단일 출처 행을 <b>기사가 있다는 이유만으로</b> 확인된 것으로 봄. 출처가 하나뿐이라는 표시를 무시함.",
    "<b>C:</b> 확인할 수 있는 수치까지 모두 버려 제안서의 근거가 사라짐. 확인된 것과 아닌 것을 가르지 않음.",
    "<b>D:</b> 대조하는 주체가 <b>Claude</b>임. 결과를 만든 쪽의 자기 확인은 독립된 확인이 아님."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "출처를 대조하는 사람이 누구인지, 단일 출처 행을 어떻게 다루는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "4.1",
  "lvl": "실전",
  "q": "Over three days, Ingrid, an operations analyst on the meal-kit team, confirmed a requirements table with her director, checked a research table against its sources, and verified a calculation table of churn by sign-up channel. She also still has an exploratory draft from day one that contains several figures she never checked. She is now about to ask Claude to write next quarter's churn-reduction plan. Which request is MOST appropriate?",
  "ko": "밀키트 팀의 운영 분석가 잉그리드가 사흘에 걸쳐 본부장과 요구 사항 표를 확정하고, 조사 표를 출처와 대조하고, 가입 경로별 해지율 계산 결과 표를 검증했음. 첫날 만든 탐색용 초안도 아직 있는데, 거기에는 한 번도 확인하지 않은 수치가 여러 개 들어 있음. 이제 Claude에게 다음 분기 해지 감소 계획을 쓰게 하려 함. 가장 적절한 요청은 무엇인가?",
  "opts": [
   {
    "t": "Base the plan on the three checked tables only, linking each claim to evidence, marking gaps as assumptions, and listing decisions.",
    "ko": "확인을 마친 표 세 개만 근거로 계획을 쓰고, 주장마다 근거를 붙이고, 빈 곳은 가정으로 표시하고, 결정 항목을 따로 모으게 하기",
    "ok": true
   },
   {
    "t": "Base the plan on the three checked tables only, but let Claude fill any gaps with figures it considers typical, without marking them.",
    "ko": "확인을 마친 표 세 개만 근거로 계획을 쓰되, 빈 곳은 Claude가 일반적이라고 보는 수치로 표시 없이 채우게 하기"
   },
   {
    "t": "Base the plan on the three checked tables and the day-one draft, linking each claim to its evidence and marking gaps as assumptions.",
    "ko": "확인을 마친 표 세 개와 첫날 초안을 근거로 계획을 쓰고, 주장마다 근거를 붙이고, 빈 곳은 가정으로 표시하게 하기"
   },
   {
    "t": "Ask Claude to write the plan from its general knowledge of retention strategies, and attach the three tables as an appendix.",
    "ko": "해지 방지 전략에 대한 Claude의 일반 지식으로 계획을 쓰게 하고, 표 세 개는 부록으로 붙이기"
   }
  ],
  "explain": {
   "good": "종합 단계는 앞 단계에서 확인을 마친 결과물만 근거로 지정해야 확인 전 초안이 계획에 섞이지 않음. 주장마다 근거를 붙이고 근거 없는 내용은 가정으로, 예산 같은 항목은 결정 항목으로 따로 모아야 실행 가능한 계획이 됨.",
   "wrongs": [
    "<b>B:</b> 빈 곳을 <b>표시 없이</b> 일반 수치로 채움. 출처 없는 숫자가 사실처럼 계획의 근거가 됨.",
    "<b>C:</b> 근거에 <b>확인하지 않은 첫날 초안</b>이 섞임. 틀린 수치가 계획에 그대로 들어갈 수 있음.",
    "<b>D:</b> 확인한 결과물을 근거로 쓰지 않고 부록으로만 붙임. 계획의 주장이 데이터와 연결되지 않음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "종합의 근거로 무엇을 지정하는지, 빈 곳을 어떻게 다루는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "4.1",
  "lvl": "기초",
  "q": "Akosua, a product manager for the fitness app, receives a draft retention plan from a colleague. One recommendation rests on the sentence \"the industry-average churn rate for fitness apps is high,\" followed by a specific percentage. No source is given, and the colleague says the number came from asking Claude. The plan will be presented to the leadership team next week. What is the MOST appropriate way to handle this figure?",
  "ko": "피트니스 앱의 제품 매니저 아코수아가 동료에게서 고객 유지 계획 초안을 받았음. 권고 하나가 \"피트니스 앱의 업계 평균 해지율은 높음\"이라는 문장과 구체적인 퍼센트 수치에 기대고 있음. 출처는 없고, 동료는 Claude에게 물어서 얻은 숫자라고 함. 계획은 다음 주 경영진에게 발표됨. 이 수치를 다루는 가장 적절한 방법은 무엇인가?",
  "opts": [
   {
    "t": "Ask Claude to find a source for the figure, and keep the figure as a fact if Claude names a plausible industry report.",
    "ko": "Claude에게 수치의 출처를 찾게 하고, 그럴듯한 업계 보고서를 대면 그 수치를 사실로 두기"
   },
   {
    "t": "Find a source with Research and open it to check the figure, or mark the figure as an assumption if no source holds up.",
    "ko": "연구 기능으로 출처를 찾아 직접 열어 수치를 확인하고, 맞는 출처가 없으면 그 수치를 가정으로 표시하기",
    "ok": true
   },
   {
    "t": "Find a source with Research and keep the figure as a fact if Research returns any source, without opening it to check.",
    "ko": "연구 기능으로 출처를 찾고, 어떤 출처든 나오면 열어서 확인하지 않고 그 수치를 사실로 두기"
   },
   {
    "t": "Keep the figure as a fact, since industry averages are widely known and rarely change much from one year to the next.",
    "ko": "업계 평균은 널리 알려져 있고 해마다 크게 바뀌지 않으므로 그 수치를 사실로 두기"
   }
  ],
  "explain": {
   "good": "출처 없는 업계 수치는 근거가 아님. 연구로 출처를 찾아 사람이 열어 대조하고, 확인되지 않으면 계획에서 \"가정\"으로 표시해야 경영진이 근거의 강도를 알 수 있음.",
   "wrongs": [
    "<b>A:</b> 확인하는 쪽이 <b>숫자를 낸 Claude 자신</b>임. 그럴듯한 보고서 이름도 지어낸 것일 수 있음.",
    "<b>C:</b> 출처가 나왔지만 <b>열어서 대조하지 않음</b>. 출처와 다른 숫자가 사실처럼 남을 수 있음.",
    "<b>D:</b> 널리 알려졌다는 가정만으로 출처를 대신함. 계획의 근거로 쓸 수 없는 숫자임."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "출처를 찾은 뒤 누가 열어 확인하는지, 확인이 안 되면 어떻게 표시하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "4.1",
  "lvl": "기초",
  "q": "A marketing team is choosing where to use Claude first. One candidate is the monthly ad spend reconciliation: each month, staff total spending from the ad platforms' execution files and compare it with the approved budget, and errors in the amounts go straight into the finance team's books. Valentina, the team lead, asks how Claude should be applied to this task. Which approach is MOST appropriate?",
  "ko": "마케팅팀이 Claude를 먼저 쓸 곳을 고르고 있음. 후보 하나는 월간 광고비 정산임. 매달 직원이 광고 플랫폼의 집행 내역 파일에서 지출을 합산해 승인 예산과 비교하고, 금액 오류는 그대로 재무팀 장부에 들어감. 팀장 발렌티나가 이 업무에 Claude를 어떻게 적용해야 하는지 물음. 가장 적절한 방식은 무엇인가?",
  "opts": [
   {
    "t": "Compute the totals from the execution files with code execution, and have a person confirm the amounts before the settlement is final.",
    "ko": "집행 내역 파일로 코드 실행을 돌려 합계를 계산하고, 정산을 확정하기 전에 사람이 금액을 확인하게 하기",
    "ok": true
   },
   {
    "t": "Have Claude total the amounts in its written answer, and have a person confirm the amounts before the settlement is final.",
    "ko": "Claude가 글로 된 답변 안에서 금액을 합산하게 하고, 정산을 확정하기 전에 사람이 금액을 확인하게 하기"
   },
   {
    "t": "Keep the whole reconciliation manual, since any error in the amounts is too costly to involve Claude in any step.",
    "ko": "금액 오류는 비용이 너무 커서 어느 단계에도 Claude를 넣을 수 없으므로 정산 전체를 손으로 하기"
   },
   {
    "t": "Compute the totals from the execution files with code execution, and let the settlement go out as final without a person confirming it.",
    "ko": "집행 내역 파일로 코드 실행을 돌려 합계를 계산하고, 사람 확인 없이 정산을 확정해 내보내기"
   }
  ],
  "explain": {
   "good": "매달 반복되고 입력 형식이 일정해 적용 후보로 맞지만 금액 오류의 비용이 큼. 계산은 코드 실행으로 하고 금액 확정은 사람이 맡아야 함.",
   "wrongs": [
    "<b>B:</b> 합산 방법이 <b>글로 된 답변</b>임. 정확해야 하는 수치를 계산하지 않고 문장으로 만듦.",
    "<b>C:</b> 계산은 코드 실행으로 정확하게 맡길 수 있음. 위험은 확정 단계에서 사람 확인으로 다루면 됨.",
    "<b>D:</b> 계산 방법은 맞지만 <b>사람 확정 없이</b> 내보냄. 장부에 바로 들어가는 금액의 책임이 사라짐."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "합계를 어떤 방법으로 내는지, 확정은 누가 하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "4.2",
  "lvl": "실전",
  "q": "A consulting team already built a \"report formatter\" Skill last quarter. Now Callum, the engagement manager, is mapping the quarterly client report workflow before expanding Claude's role. He starts the mapping table by listing every place the existing Skill could be used, and plans to fill in the remaining steps afterward. A colleague says the order is wrong. What should Callum do instead?",
  "ko": "컨설팅팀이 지난 분기에 \"보고서 서식 정리\" 스킬을 이미 만들었음. 이제 프로젝트 매니저 캘럼이 Claude의 역할을 넓히기 전에 분기 고객 보고서 업무 흐름을 단계별로 나누고 있음. 그는 기존 스킬을 쓸 수 있는 곳부터 모두 적으며 위임 표를 시작했고, 나머지 단계는 나중에 채울 계획임. 동료가 순서가 틀렸다고 말함. 캘럼은 대신 어떻게 해야 하는가?",
  "opts": [
   {
    "t": "List the steps the existing Skill can cover first, apply the risk criteria to each of those steps, and add the other steps later.",
    "ko": "기존 스킬이 맡을 수 있는 단계부터 적고, 그 단계마다 판단 기준을 적용한 뒤, 나머지 단계는 나중에 더하기"
   },
   {
    "t": "List the workflow's steps first, apply the risk criteria once to the workflow as a whole, and choose features at the end.",
    "ko": "업무 흐름의 단계부터 모두 적고, 판단 기준은 흐름 전체에 한 번만 적용한 뒤, 기능은 마지막에 고르기"
   },
   {
    "t": "Build two more Skills first so that every step of the workflow already has a feature before the mapping table is drawn up.",
    "ko": "위임 표를 만들기 전에 흐름의 모든 단계에 기능이 생기도록 스킬 두 개를 먼저 더 만들기"
   },
   {
    "t": "List the workflow's steps first, apply the risk criteria to each step, and choose features such as the Skill only at the end.",
    "ko": "업무 흐름의 단계부터 모두 적고, 단계마다 판단 기준을 적용한 뒤, 스킬 같은 기능은 마지막에 고르기",
    "ok": true
   }
  ],
  "explain": {
   "good": "위임 매핑은 일을 먼저 단계로 나누고, 단계마다 되돌릴 수 있는지, 손해, 판단 필요, 책임을 따로 따진 뒤 마지막에 기능을 맞추는 순서임. 기능부터 떠올리면 일에 맞지 않는 기능이 배치됨.",
   "wrongs": [
    "<b>A:</b> 출발점이 여전히 <b>기존 스킬</b>임. 스킬이 맡지 못하는 단계가 뒤로 밀리고 기능 중심 매핑이 됨.",
    "<b>B:</b> 기준을 <b>흐름 전체에 한 번만</b> 적용함. 기준은 단계마다 따로 적용해야 단계별 위험이 드러남.",
    "<b>C:</b> 매핑 전에 기능부터 더 만듦. 어떤 단계에 무엇이 필요한지 모른 채 기능을 늘림."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "단계와 기능 중 무엇을 먼저 적는지, 기준을 어느 단위로 적용하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "4.2",
  "lvl": "기초",
  "q": "The company is planning a reorganization that will eliminate several roles, and HR wants Claude's help with the process. The steps are: summarize the severance policy for managers, compile the list of affected roles from the HR system export, draft an FAQ for affected employees, and tell each affected employee about the decision in a private meeting. Ewa, the HR director, asks which step must stay entirely with a person. Which step is it?",
  "ko": "회사가 몇몇 직무를 없애는 조직 개편을 계획하고 있고, 인사팀은 이 과정에 Claude의 도움을 받으려 함. 단계는 관리자용 퇴직 보상 정책 요약, 인사 시스템 내보내기 파일에서 대상 직무 목록 정리, 대상 직원용 자주 묻는 질문 초안 작성, 대상 직원 한 명 한 명에게 개별 면담으로 결정 알리기임. 인사 책임자 에바가 사람이 전부 맡아야 할 단계가 무엇인지 물음. 어느 단계인가?",
  "opts": [
   {
    "t": "Telling each affected employee about the decision in a private one-on-one meeting with their manager",
    "ko": "대상 직원 한 명 한 명에게 관리자와의 개별 면담에서 결정을 알리기",
    "ok": true
   },
   {
    "t": "Drafting the FAQ for each affected employee before the private one-on-one meeting with their manager",
    "ko": "관리자와의 개별 면담 전에 대상 직원용 자주 묻는 질문 초안을 작성하기"
   },
   {
    "t": "Compiling the list of affected roles from the export before each meeting with their manager",
    "ko": "면담 전에 내보내기 파일에서 대상 직무 목록을 정리하기"
   },
   {
    "t": "Summarizing the severance policy for each manager before the private one-on-one meetings",
    "ko": "개별 면담 전에 관리자용 퇴직 보상 정책을 요약하기"
   }
  ],
  "explain": {
   "good": "직무가 없어진다는 결정을 당사자에게 알리는 일은 사람의 판단과 공감이 결과의 핵심이고 되돌릴 수 없는 단계임. 회사 명의의 책임도 걸려 있어 사람 유지로 둠.",
   "wrongs": [
    "<b>B:</b> 자주 묻는 질문은 <b>초안</b>이라 Claude가 쓰고 인사 담당자가 검토하는 사람 검토 단계로 둘 수 있음.",
    "<b>C:</b> 파일에서 목록을 정리하는 일은 기계적이고 담당자가 확인할 수 있어 Claude에게 맡길 수 있음.",
    "<b>D:</b> 정책 문서 요약은 관리자가 원문과 대조해 쓸 수 있는 초안 작업이라 사람이 전부 맡을 필요는 없음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "어느 단계에서 사람의 공감과 판단이 결과의 핵심인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "4.2",
  "lvl": "실전",
  "q": "In the logistics division, Claude drafts the monthly cost variance commentary, and Joon, a finance analyst, reviews it before it goes to the CFO. In this month's review meeting, the CFO asks Joon why a large variance was attributed to fuel surcharges. Joon cannot explain the reasoning and says, \"That is what the draft said.\" The ledger data was attached but never opened. What should the finance manager do next?",
  "ko": "물류 부문에서 Claude가 월간 비용 차이 설명 초안을 쓰고, 재무 분석가 준이 검토한 뒤 CFO에게 올림. 이번 달 검토 회의에서 CFO가 큰 차이를 왜 유류 할증료 탓으로 봤는지 묻자, 준은 근거를 설명하지 못하고 \"초안에 그렇게 적혀 있었다\"고 답함. 장부 데이터는 첨부되어 있었지만 한 번도 열어 보지 않았음. 재무 매니저가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Treat it as a sign of over-delegation, and restore the review with the analyst checking each stated cause against the ledger before submission.",
    "ko": "이를 과도한 위임의 신호로 보고, 제출 전에 분석가가 설명된 원인마다 장부와 대조하도록 검토를 되살리기",
    "ok": true
   },
   {
    "t": "Treat it as a sign of over-delegation, and restore the review with Claude checking each stated cause against the ledger data before submission.",
    "ko": "이를 과도한 위임의 신호로 보고, 제출 전에 Claude가 설명된 원인마다 장부와 대조하도록 검토를 되살리기"
   },
   {
    "t": "Treat it as a sign of over-delegation, and restore the review by leaving it to whichever analyst is free that month before submission.",
    "ko": "이를 과도한 위임의 신호로 보고, 제출 전 검토를 그달 시간이 되는 분석가에게 맡기는 방식으로 되살리기"
   },
   {
    "t": "Switch to a more capable model so that the variance commentary explains its own reasoning in more detail for the CFO.",
    "ko": "차이 설명이 CFO를 위해 근거를 더 자세히 스스로 설명하도록 더 강력한 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "담당자가 결과의 근거를 설명하지 못하는 것은 과도한 위임의 신호임. 해당 단계를 실제 사람 검토로 되돌리고, 누가(분석가), 무엇을(원인과 장부), 언제(제출 전) 확인할지 정해야 함.",
   "wrongs": [
    "<b>B:</b> 대조하는 주체가 <b>Claude</b>임. 분석가가 근거를 모르는 문제는 그대로 남고, 자기 점검은 책임 있는 확인이 아님.",
    "<b>C:</b> 검토자를 <b>그때그때 시간 되는 사람</b>으로 둠. 담당자가 정해지지 않은 단계는 관문이 아니어서 다시 생략됨.",
    "<b>D:</b> 근거를 더 길게 써도 사람이 장부와 대조하지 않으면 같은 일이 반복됨. 모델을 바꿔도 검토 구조의 문제는 그대로 남음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "되살린 검토에서 누가 무엇과 대조하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "4.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Wen, a marketing operations lead, filled in a delegation mapping form for the monthly customer newsletter sent to 30,000 subscribers. The steps are: pull product updates from release notes (AI-executed), draft the articles (human-reviewed), and approve and schedule the send (human-retained). The gate column, meant to say who checks what and when, is still empty for the second and third steps. Which TWO entries BEST complete the design? (Select TWO.)",
  "ko": "마케팅 운영 리드 웬이 구독자 3만 명에게 보내는 월간 고객 뉴스레터의 위임 매핑 양식을 채웠음. 단계는 릴리스 노트에서 제품 업데이트 뽑기(AI 실행), 기사 초안 작성(사람 검토), 발송 승인과 예약(사람 유지)임. 누가 무엇을 언제 확인하는지 적는 관문 열이 둘째와 셋째 단계에서 아직 비어 있음. 설계를 가장 잘 완성하는 항목 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Article drafts: Claude checks feature accuracy and tone against the release notes by itself before the send is scheduled.",
    "ko": "기사 초안: 발송 예약 전에 Claude가 기능 설명의 정확성과 어조를 릴리스 노트와 스스로 대조해 확인함"
   },
   {
    "t": "Send approval: the marketing manager checks the final version and the recipient list after the scheduled send goes out.",
    "ko": "발송 승인: 예약 발송이 나간 뒤에 마케팅 매니저가 최종본과 수신자 목록을 확인함"
   },
   {
    "t": "Article drafts: the product marketer checks accuracy and tone against the release notes before the send is scheduled.",
    "ko": "기사 초안: 발송 예약 전에 제품 마케터가 내용의 정확성과 어조를 릴리스 노트와 대조해 확인함",
    "ok": true
   },
   {
    "t": "Pulling updates: move this step to human-retained, since the release notes are written by a different team.",
    "ko": "업데이트 뽑기: 릴리스 노트는 다른 팀이 쓰므로 이 단계를 사람 유지로 옮김"
   },
   {
    "t": "Send approval: the marketing manager checks the final version and the recipient list before the send is scheduled.",
    "ko": "발송 승인: 발송 예약 전에 마케팅 매니저가 최종본과 수신자 목록을 확인함",
    "ok": true
   }
  ],
  "explain": {
   "good": "관문 열이 비어 있는 사람 검토와 사람 유지 단계는 설계가 끝나지 않은 상태임. 기사 초안은 정해진 사람이 무엇을 대조할지, 발송은 책임자가 무엇을 확인할지를 다음 단계 전 시점과 함께 적어야 함.",
   "wrongs": [
    "<b>A:</b> 확인하는 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 점검은 사람 검토 단계를 대신하지 못함.",
    "<b>B:</b> 확인 시점이 <b>발송 뒤</b>임. 3만 명에게 나간 메일은 되돌릴 수 없어 관문이 되지 못함.",
    "<b>D:</b> 되돌릴 수 있고 기계적인 추출을 사람 유지로 옮길 근거가 없음. 다른 팀이 쓴 자료라는 점은 위험을 높이지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "관문마다 누가, 무엇을, 언제 확인하는지 세 가지를 모두 갖췄는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "4.3",
  "lvl": "기초",
  "q": "An account team writes quarterly performance reports for clients in a shared Claude Project. On almost every draft, the reviewing director, Sipho, makes the same correction: figures appear without the name of the source file they came from. Team members sometimes remember to ask for source names in their requests and sometimes forget. Which change BEST stops this recurring correction?",
  "ko": "어카운트팀이 공유 Claude 프로젝트에서 고객사 분기 성과 보고서를 씀. 검토하는 디렉터 시포는 거의 모든 초안에서 같은 수정을 함. 수치가 어느 출처 파일에서 왔는지 이름이 없이 나온다는 것임. 팀원들은 요청할 때 출처 이름을 달라고 적을 때도 있고 잊을 때도 있음. 이 반복 수정을 멈추는 가장 좋은 변경은 무엇인가?",
  "opts": [
   {
    "t": "Add a rule to the Project instructions to show the source file name in parentheses next to every figure.",
    "ko": "모든 수치 옆에 출처 파일명을 괄호로 표시하라는 규칙을 프로젝트 지침에 넣기",
    "ok": true
   },
   {
    "t": "Switch the team to the most capable model, since a stronger model will cite source files without being told to.",
    "ko": "더 강력한 모델은 말하지 않아도 출처 파일을 밝힐 것이므로 팀 전체를 상위 모델로 바꾸기"
   },
   {
    "t": "Add a past report that shows the source file name next to every figure to the Project knowledge as an example.",
    "ko": "모든 수치 옆에 출처 파일명이 적힌 과거 보고서를 예시로 프로젝트 지식 기반에 올리기"
   },
   {
    "t": "Add a line to each request asking Claude to show the source file name in parentheses next to every figure.",
    "ko": "요청할 때마다 모든 수치 옆에 출처 파일명을 괄호로 표시해 달라는 문장을 넣기"
   }
  ],
  "explain": {
   "good": "모든 수치에 출처를 붙이는 것은 항상 지킬 행동 규칙이라 프로젝트 지침에 두는 것이 맞음. 지침의 규칙은 요청하지 않아도 모든 대화에 적용되므로 사람마다 잊는 문제가 사라짐.",
   "wrongs": [
    "<b>B:</b> 출처 표시는 설정으로 해결할 문제임. 모델 등급을 바꿔도 해결되지 않음. 정하지 않은 형식을 모델이 알아서 지키지 않음.",
    "<b>C:</b> 규칙을 <b>참고 자료 속 예시</b>로 둠. 사실 자료와 섞여 규칙으로 지켜진다는 보장이 없음.",
    "<b>D:</b> 규칙을 <b>요청마다</b> 넣음. 지금처럼 사람마다 잊는 일이 반복되어 수정이 계속 나옴."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "출처 표시가 항상 지킬 규칙인지, 그 규칙을 어디에 둬야 모든 요청에 적용되는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "4.3",
  "lvl": "실전",
  "q": "Inés, a research analyst, built a workflow for summarizing policy papers: she uses a Claude Project but gives most rules, the glossary and the step order in her own chat messages each time. When her colleague Tom ran the workflow with the same input files, his summary had different sections and no verification column. Inés will hand the workflow to Tom next month. What should she do next?",
  "ko": "연구 분석가 이네스가 정책 보고서 요약 흐름을 만들었음. Claude 프로젝트를 쓰지만 대부분의 규칙, 용어집, 단계 순서는 매번 자기 채팅 메시지로 줌. 동료 톰이 같은 입력 파일로 이 흐름을 돌렸더니 요약의 섹션이 다르고 검증 열도 없었음. 이네스는 다음 달 이 흐름을 톰에게 넘길 예정임. 이네스가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Have Tom switch to the most capable model, since different results between two people come from model variability.",
    "ko": "두 사람의 결과가 다른 것은 모델의 변동 때문이므로 톰이 가장 강력한 모델로 바꾸게 하기"
   },
   {
    "t": "Move her rules, glossary and step order into the Project settings, then confirm it works by running it again herself with the same files.",
    "ko": "규칙, 용어집, 단계 순서를 프로젝트 설정으로 옮긴 뒤 이네스가 같은 파일로 직접 다시 돌려 작동을 확인하기"
   },
   {
    "t": "Move her rules, glossary and step order into the Project settings, then have Tom run it again with the same input files.",
    "ko": "규칙, 용어집, 단계 순서를 프로젝트 설정으로 옮긴 뒤 톰이 같은 입력 파일로 다시 돌려 보게 하기",
    "ok": true
   },
   {
    "t": "Write her usual chat messages into a document Tom pastes in, then have Tom run it again with the same input files.",
    "ko": "평소 채팅 메시지를 톰이 붙여넣을 문서로 적어 준 뒤 톰이 같은 입력 파일로 다시 돌려 보게 하기"
   }
  ],
  "explain": {
   "good": "동료가 같은 입력으로 다른 결과를 얻은 것은 흐름이 한 사람의 대화 습관에 기대고 있다는 뜻임. 규칙은 지침에, 용어집은 지식 기반에, 단계 순서는 스킬에 담은 뒤 동료가 같은 입력으로 시험 실행해야 반복 가능한지 확인됨.",
   "wrongs": [
    "<b>A:</b> 결과 차이의 원인은 설정 없이 대화로 준 맥락의 차이임. 모델을 바꿔도 빠진 규칙과 절차는 채워지지 않음.",
    "<b>B:</b> 시험 실행하는 사람이 <b>만든 본인</b>임. 본인은 빠진 맥락을 알고 있어 다른 사람이 쓸 때의 차이를 확인하지 못함.",
    "<b>D:</b> 설정으로 옮기지 않고 <b>붙여넣을 문서</b>로 넘김. 매번 붙여넣는 습관에 기대는 구조가 그대로 남음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "맥락을 어디에 담는지, 시험 실행을 누가 하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "4.3",
  "lvl": "기초",
  "q": "Marisol, a sales analyst, recorded one cycle of her weekly regional sales summary to build an optimization backlog. Her manual steps are: pasting the same regional naming rules into the chat, uploading this week's sales export, rechecking growth rates with a calculator, and rewriting Claude's conclusion into an action-item layout. Which step should stay as it is rather than be moved into the Project's settings?",
  "ko": "영업 분석가 마리솔이 개선 후보 목록을 만들려고 주간 지역 영업 요약을 한 회차 돌며 기록했음. 손으로 하는 단계는 같은 지역 명칭 규칙을 채팅에 붙여넣기, 이번 주 영업 내보내기 파일 올리기, 증감률을 계산기로 다시 확인하기, Claude의 결론을 실행 항목 구성으로 고쳐 쓰기임. 프로젝트 설정으로 옮기지 않고 그대로 둬야 할 단계는 무엇인가?",
  "opts": [
   {
    "t": "Leave the upload of this week's sales export as it is, because that file is new input every week.",
    "ko": "이번 주 영업 내보내기 파일 올리기는 그대로 두기. 그 파일은 매주 바뀌는 새 입력이기 때문",
    "ok": true
   },
   {
    "t": "Leave the pasting of the regional naming rules as it is, because those rules are short enough to paste every week.",
    "ko": "지역 명칭 규칙 붙여넣기는 그대로 두기. 그 규칙은 매주 붙여넣어도 될 만큼 짧기 때문"
   },
   {
    "t": "Leave the calculator check of the growth rates as it is, because a person must check those numbers every week.",
    "ko": "증감률 계산기 재확인은 그대로 두기. 사람이 그 숫자를 매주 확인해야 하기 때문"
   },
   {
    "t": "Leave the rewrite of the conclusion into action items as it is, because that text is new every week.",
    "ko": "결론을 실행 항목으로 고쳐 쓰기는 그대로 두기. 그 글은 매주 새로 나오기 때문"
   }
  ],
  "explain": {
   "good": "매주 바뀌는 데이터는 그 회차의 입력이라 설정으로 옮길 대상이 아님. 나머지 세 단계는 반복이나 수정 신호라 지식 기반, 코드 실행, 지침으로 옮겨 줄일 수 있음.",
   "wrongs": [
    "<b>B:</b> 같은 규칙을 매주 붙여넣는 것은 <b>반복</b> 신호임. 짧아도 지식 기반이나 지침에 두면 붙여넣을 필요가 없음.",
    "<b>C:</b> 계산기 재확인은 <b>수정</b> 신호임. 증감률은 코드 실행으로 계산하고 사람은 계산식과 결과를 확인하면 됨.",
    "<b>D:</b> 결론 내용은 매주 달라도 실행 항목이라는 <b>형식</b>은 같음. 형식 규칙을 지침에 넣으면 고쳐 쓰는 수고가 줄어듦."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "매주 바뀌는 것이 내용인지, 형식이나 규칙인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "4.4",
  "lvl": "실전",
  "multi": 2,
  "q": "Aurelio, a legal operations manager, is writing a one-page memo to the COO about a four-week pilot in which Claude extracted clauses and drafted redlines for 32 vendor contracts, while legal staff approved every change and signed. Review time per contract was logged throughout. The COO, who focuses on results, must decide whether to extend the workflow to sales contracts. Which TWO items belong in the memo? (Select TWO.)",
  "ko": "법무 운영 매니저 아우렐리오가 COO에게 보낼 한 쪽짜리 메모를 쓰고 있음. 4주 시범 운영에서 Claude는 공급업체 계약 32건의 조항 추출과 수정안 초안을 맡았고, 모든 변경 승인과 서명은 법무 담당자가 했음. 계약당 검토 시간은 기간 내내 기록했음. 성과를 중시하는 COO는 이 흐름을 영업 계약으로 넓힐지 결정해야 함. 메모에 들어가야 할 항목 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Review time per contract estimated by Claude for sales contracts, with a short note on how it was estimated.",
    "ko": "Claude가 영업 계약에 대해 추정한 계약당 검토 시간과, 어떻게 추정했는지에 대한 짧은 설명"
   },
   {
    "t": "Review time per contract measured from the pilot logs, with a short note on how it was measured.",
    "ko": "시범 운영 기록으로 잰 계약당 검토 시간과, 어떻게 측정했는지에 대한 짧은 설명",
    "ok": true
   },
   {
    "t": "A statement that legal staff still sign, with the approval criteria loosened so that low-risk changes skip their approval.",
    "ko": "법무 담당자가 여전히 서명하되, 위험이 낮은 변경은 승인을 건너뛰도록 승인 기준을 느슨하게 한다는 문장"
   },
   {
    "t": "A statement that legal staff still approve every change and sign, with the approval criteria unchanged.",
    "ko": "법무 담당자가 여전히 모든 변경을 승인하고 서명하며 승인 기준은 바뀌지 않는다는 문장",
    "ok": true
   },
   {
    "t": "Every prompt and Skill setting used in the pilot, so that the COO can judge the workflow's technical quality.",
    "ko": "COO가 흐름의 기술적 품질을 판단하도록 시범 운영에 쓴 모든 프롬프트와 스킬 설정"
   }
  ],
  "explain": {
   "good": "결과 중심 임원에게는 측정된 성과와 그대로 유지되는 승인 기준이 결정에 필요한 정보임. 기록으로 잰 검토 시간과 측정 방법, 법무 담당자의 승인과 서명이 유지된다는 점을 함께 적어야 함.",
   "wrongs": [
    "<b>A:</b> 성과 근거가 <b>Claude의 추정치</b>임. 기록이 있는데도 측정하지 않은 숫자로 확대를 판단하게 함.",
    "<b>C:</b> 확대하면서 <b>승인 기준을 느슨하게</b> 한다고 적음. 시범 운영에서 검증한 흐름과 다르고, 사람 확인 단계를 줄이는 과장된 약속임.",
    "<b>E:</b> 결과 중심 임원에게 기술 세부만 늘어놓음. 결정에 필요한 성과와 승인 기준 정보가 묻힘."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "성과 숫자가 실측인지, 사람 승인 기준이 그대로 남는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "4.4",
  "lvl": "실전",
  "q": "The customer support team will start using a workflow in which Claude drafts email replies and agents check them before sending. During the pilot, the most common errors were outdated plan names and refund amounts that did not match the account. Darius, the team lead, is preparing the training session for the 25 agents who will use it daily. Which explanation BEST fits this audience?",
  "ko": "고객지원팀이 Claude가 이메일 답변 초안을 쓰고 상담원이 확인한 뒤 보내는 흐름을 쓰기 시작함. 시범 운영에서 가장 흔한 오류는 예전 요금제 이름과 계정과 맞지 않는 환불 금액이었음. 팀장 다리우스가 이 흐름을 매일 쓸 상담원 25명을 위한 교육을 준비하고 있음. 이 청중에게 가장 잘 맞는 설명은 무엇인가?",
  "opts": [
   {
    "t": "Which steps Claude drafts, what agents must check before sending, and that the latest model's drafts rarely need edits.",
    "ko": "Claude가 초안을 쓰는 단계, 상담원이 보내기 전에 확인할 항목, 그리고 최신 모델의 초안은 거의 고칠 필요가 없다는 점"
   },
   {
    "t": "That Claude now handles customer replies, so agents mainly need to watch the queue and send what appears in it.",
    "ko": "이제 Claude가 고객 답변을 처리하므로 상담원은 주로 대기열을 보며 올라온 답변을 보내면 된다는 점"
   },
   {
    "t": "Which steps Claude drafts, the measured time savings for the department, and that each agent decides what to check before sending.",
    "ko": "Claude가 초안을 쓰는 단계, 부서 전체의 측정된 시간 절감, 그리고 보내기 전에 무엇을 확인할지는 상담원마다 정한다는 점"
   },
   {
    "t": "Which steps Claude drafts, what agents must check before sending, and the error types seen most often in the pilot.",
    "ko": "Claude가 초안을 쓰는 단계, 상담원이 보내기 전에 확인할 항목, 시범 운영에서 가장 자주 나온 오류 유형",
    "ok": true
   }
  ],
  "explain": {
   "good": "현장 사용자는 업무가 어떻게 바뀌는지가 관심사라 맡기는 단계, 직접 확인할 항목, 자주 보이는 오류 유형이 설명의 중심이 되어야 함. 시범 운영에서 실제로 나온 요금제 이름과 환불 금액 오류를 알려 줘야 확인이 제대로 됨.",
   "wrongs": [
    "<b>A:</b> 오류 유형 대신 <b>거의 고칠 필요가 없다</b>고 말함. 확인 단계를 약하게 만들고 첫 오류에서 신뢰를 잃음.",
    "<b>B:</b> \"Claude가 처리함\"은 누가 발송을 결정하는지 지우는 과장임. 상담원의 확인 단계가 사라진 것처럼 읽힘.",
    "<b>C:</b> 확인 항목을 <b>상담원마다 판단</b>에 맡김. 현장 사용자에게 필요한 확인 기준이 빠지고 시간 절감은 임원용 정보임."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "현장 사용자가 무엇을 알아야 매일 제대로 확인할 수 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "5.1",
  "lvl": "기초",
  "q": "A design operations coordinator uses a Project to write product-page specs for the web team. Months ago she told Claude in a chat to remember the six brand color codes, and since then most specs have used them. Lately some specs show a code that is one or two characters off, and the web team has published two wrong colors. The brand guide PDF that lists the codes has never been added to the Project. What is the MOST appropriate change?",
  "ko": "디자인 운영 코디네이터가 프로젝트로 웹팀에 넘길 상품 페이지 사양서를 씀. 몇 달 전 대화에서 Claude에게 브랜드 색상 코드 여섯 개를 기억해 달라고 했고, 그 뒤로 대부분의 사양서가 그 코드를 씀. 최근 일부 사양서에 한두 글자가 틀린 코드가 나왔고, 웹팀은 잘못된 색상을 두 번 게시함. 코드가 적힌 브랜드 가이드 PDF는 프로젝트에 올린 적이 없음. 가장 적절한 변경은 무엇인가?",
  "opts": [
   {
    "t": "Upload the brand guide to the Project's files, and add an instruction to take every color code from that file only.",
    "ko": "브랜드 가이드를 프로젝트 파일에 올리고, 모든 색상 코드는 그 파일에서만 가져오라는 지침을 추가하기",
    "ok": true
   },
   {
    "t": "Upload the brand guide to the Project's files, and leave the instructions as they are, since Claude can now take every code from it.",
    "ko": "브랜드 가이드를 프로젝트 파일에 올리고, 이제 Claude가 그 파일에서 코드를 가져올 수 있으므로 지침은 그대로 두기"
   },
   {
    "t": "Repeat the six codes to Claude and ask it to remember them exactly, and add an instruction to take every color code from memory.",
    "ko": "Claude에게 코드 여섯 개를 다시 알려 정확히 기억해 달라고 하고, 모든 색상 코드는 메모리에서 가져오라는 지침을 추가하기"
   },
   {
    "t": "Switch the Project to the most capable model, which is more likely to recall the exact color codes from her earlier chats.",
    "ko": "예전 대화에서 알려 준 색상 코드를 더 정확히 떠올리도록 프로젝트를 가장 성능 높은 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "색상 코드는 바뀌지 않는 고정 사실이라 매번 정확히 떠올린다는 보장이 없는 메모리에 맞지 않음. 코드가 든 브랜드 가이드를 지식 기반에 올리고, 그 파일에서만 코드를 가져오라는 규칙을 지침에 함께 두어야 규칙과 자료의 짝이 맞음.",
   "wrongs": [
    "<b>B:</b> 파일 업로드는 맞지만 <b>사용 규칙을 두지 않음</b>. 자료만 있고 규칙이 없으면 어떤 사양서는 파일을 쓰고 어떤 사양서는 쓰지 않음.",
    "<b>C:</b> 규칙은 두지만 코드를 가져올 곳이 <b>메모리</b>임. 고정 사실을 메모리에 맡겨 생긴 문제가 그대로 남음.",
    "<b>D:</b> 모델을 바꿔도 코드를 맡긴 위치는 그대로임. 빠진 설정은 모델을 바꿔도 채워지지 않음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "색상 코드가 어떤 종류의 정보인지, 그리고 지금 어디에 맡겨져 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "5.1",
  "lvl": "실전",
  "q": "A brand strategist works for two cosmetics companies that compete with each other. After a confidential detail from Client A appeared in a Client B draft, she moved each client into its own Project. A week later, a Client B draft again mentions Client A's launch timing. She had discussed that timing with Claude in regular chats outside any Project, and neither Project's files nor instructions contain it. What should she do next?",
  "ko": "브랜드 전략가가 서로 경쟁하는 화장품 회사 두 곳의 일을 함. 고객사 A의 기밀이 고객사 B 초안에 나온 뒤, 고객사마다 프로젝트를 따로 만들어 옮김. 일주일 뒤 고객사 B 초안에 다시 고객사 A의 출시 시점이 나옴. 전략가는 그 출시 시점을 어떤 프로젝트에도 속하지 않은 일반 대화에서 Claude와 이야기한 적이 있고, 두 프로젝트의 파일과 지침에는 그 내용이 없음. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Turn off memory for her entire account, so that details from chats outside the Projects stay out of client work.",
    "ko": "계정 전체의 메모리를 꺼서 프로젝트 밖 대화의 내용이 고객사 작업에 섞이지 않게 하기"
   },
   {
    "t": "Delete the project memory entries in each client Project, so details from chats outside the Projects stay out of client work.",
    "ko": "고객사 프로젝트마다 프로젝트 메모리 항목을 지워 프로젝트 밖 대화의 내용이 고객사 작업에 섞이지 않게 하기"
   },
   {
    "t": "Turn off the use of account memory in each client Project, so details from chats outside the Projects stay out of client work.",
    "ko": "고객사 프로젝트마다 계정 메모리 사용을 꺼서 프로젝트 밖 대화의 내용이 고객사 작업에 섞이지 않게 하기",
    "ok": true
   },
   {
    "t": "Hold future talks about Client A in incognito chats, and leave her past chats and both client Projects' settings exactly as they are.",
    "ko": "앞으로 고객사 A 이야기는 시크릿 채팅에서 하고, 지난 대화와 두 고객사 프로젝트 설정은 그대로 두기"
   }
  ],
  "explain": {
   "good": "두 프로젝트의 파일과 지침에는 그 정보가 없고, 프로젝트 밖 일반 대화에서 나눈 내용임. 프로젝트 밖 대화의 계정 메모리는 프로젝트 안에서도 함께 쓰이므로, 고객사별로 기억을 완전히 나누려면 고객사 프로젝트에서 계정 메모리 사용을 끔.",
   "wrongs": [
    "<b>A:</b> 끄는 방향은 맞지만 <b>범위가 계정 전체</b>임. 메모리를 계정 전체에서 끄는 것은 고객사 분리의 해결책이 아니고, 고객사와 상관없는 대화의 메모리까지 잃음.",
    "<b>B:</b> 지우는 대상이 <b>프로젝트 메모리</b>임. 정보는 프로젝트 밖 대화에서 왔으므로 계정 메모리가 계속 섞여 들어옴.",
    "<b>D:</b> 시크릿 채팅은 앞으로의 대화를 기록과 메모리에서 뺄 뿐임. 이미 쌓인 계정 메모리는 그대로 프로젝트에 섞여 들어옴."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "그 정보를 처음 나눈 곳이 프로젝트 안인지 밖인지, 그 기억이 어디까지 함께 쓰이는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "5.2",
  "lvl": "기초",
  "q": "A warehouse operations lead keeps a private Project for answering staff questions about stock levels. The stock tracker is a Google Doc that the team edits several times a day. Every Monday she downloads it and uploads a fresh copy to the Project's files, deleting last week's copy. By Thursday, answers often quote stock counts that changed on Tuesday or Wednesday. What is the MOST appropriate next step?",
  "ko": "물류창고 운영 리드가 직원들의 재고 문의에 답하는 비공개 프로젝트를 씀. 재고표는 팀이 하루에도 여러 번 고치는 Google Docs 문서임. 리드는 매주 월요일 이 문서를 내려받아 새 사본을 프로젝트 파일에 올리고 지난주 사본은 지움. 목요일쯤이면 답변이 화요일이나 수요일에 바뀐 재고 수량을 예전 값으로 인용하는 일이 잦음. 가장 적절한 다음 단계는 무엇인가?",
  "opts": [
   {
    "t": "Add the tracker to the Project through the Google Drive connector, so answers read the Doc's latest content, not Monday's copy.",
    "ko": "Google Drive 커넥터로 재고표를 프로젝트에 추가해 답변이 월요일 사본 대신 문서의 최신 내용을 읽게 하기",
    "ok": true
   },
   {
    "t": "Upload a fresh copy of the tracker to the Project's files every morning, so answers read the latest copy, not Monday's copy.",
    "ko": "매일 아침 재고표 새 사본을 프로젝트 파일에 올려 답변이 월요일 사본 대신 가장 최근 사본을 읽게 하기"
   },
   {
    "t": "Add the tracker to the Project through the Google Drive connector, and keep uploading Monday's copy to the files as a backup.",
    "ko": "Google Drive 커넥터로 재고표를 프로젝트에 추가하고, 월요일 사본도 예비용으로 계속 파일에 올리기"
   },
   {
    "t": "Add an instruction telling Claude to warn that stock counts may be outdated, and keep uploading the copy to the files every Monday.",
    "ko": "재고 수량이 오래된 값일 수 있다고 경고하라는 지침을 추가하고, 매주 월요일 사본 업로드는 계속하기"
   }
  ],
  "explain": {
   "good": "재고표는 하루에도 여러 번 바뀌는데 직접 올린 파일은 올린 시점의 내용 그대로임. 비공개 프로젝트에서 Google Drive 커넥터로 추가한 Google Docs 문서는 Drive의 최신 내용과 동기화되므로 매번 사본을 올릴 필요가 없음.",
   "wrongs": [
    "<b>B:</b> 사본을 올리는 <b>주기만 줄임</b>. 하루에도 여러 번 바뀌는 문서라 여전히 낡은 수량이 나오고 매일 손이 감.",
    "<b>C:</b> 커넥터 연결은 맞지만 <b>월요일 사본을 함께 남김</b>. 같은 문서의 두 버전이 있으면 이전 수량이 인용될 수 있음.",
    "<b>D:</b> 경고 문구는 낡은 수량을 고치지 못함. 원인인 사본 업로드 방식이 그대로임."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "문서가 얼마나 자주 바뀌는지와 직접 올린 파일이 언제 시점의 내용을 담는지 비교할 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "5.2",
  "lvl": "실전",
  "multi": 2,
  "q": "A sales operations specialist uses the Gmail connector so Claude can draft follow-up emails after trade-show meetings. The company is on a Team plan, and the owner has set the connector so that actions cannot run without the user's approval. She wants Claude to send about forty follow-ups overnight while she is offline. A colleague mentions a different mail connector in the public directory that \"sends without asking.\" Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "영업 운영 담당자가 Gmail 커넥터로 Claude에게 박람회 미팅 후속 메일 초안을 쓰게 함. 회사는 Team 플랜이고, 소유자는 사용자 승인 없이 커넥터 동작이 실행되지 않도록 설정해 둠. 담당자는 자신이 오프라인인 밤사이 Claude가 후속 메일 40통쯤을 보내기를 원함. 한 동료는 공개 디렉터리에 \"묻지 않고 보내는\" 다른 메일 커넥터가 있다고 알려 줌. 가장 적절한 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Keep Claude drafting the follow-ups, and plan for the public-directory connector to send each one overnight without her approval.",
    "ko": "후속 메일 초안은 Claude가 계속 쓰게 하고, 밤사이 발송은 공개 디렉터리 커넥터가 담당자 승인 없이 한 통씩 보내도록 계획하기"
   },
   {
    "t": "Keep Claude drafting the follow-ups, and add an instruction telling Claude to send them overnight without asking her first.",
    "ko": "후속 메일 초안은 Claude가 계속 쓰게 하고, 담당자에게 묻지 말고 밤사이 보내라는 지침을 추가하기"
   },
   {
    "t": "Keep Claude drafting the follow-ups, and plan for her to approve each send herself when she is back online in the morning.",
    "ko": "후속 메일 초안은 Claude가 계속 쓰게 하고, 발송은 아침에 담당자가 돌아와 한 통씩 직접 승인하도록 계획하기",
    "ok": true
   },
   {
    "t": "Ask the workspace owner about the connector rules if unattended sending is truly needed, instead of working around the setting.",
    "ko": "무인 발송이 꼭 필요하다면 설정을 우회하지 말고 워크스페이스 소유자에게 커넥터 규칙을 문의하기",
    "ok": true
   },
   {
    "t": "Switch to a more capable model, which can finish the overnight sending without needing the approval step at all.",
    "ko": "승인 단계 없이도 밤사이 발송을 끝낼 수 있도록 더 성능 높은 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "소유자가 승인 없는 실행을 막아 두었으므로 Claude가 초안을 쓰고 발송은 사람이 하나씩 승인하는 흐름이 이 설정 안에서 맞는 설계임. 무인 발송이 꼭 필요하면 설정을 우회하지 않고 설정 권한이 있는 소유자에게 문의함.",
   "wrongs": [
    "<b>A:</b> 초안 작성은 맞지만 발송에 <b>공개 디렉터리의 다른 커넥터</b>를 씀. 조직이 승인하지 않은 제공자일 수 있고 소유자가 정한 설정을 우회함.",
    "<b>B:</b> 초안 작성은 맞지만 <b>지침 문구로 승인 단계를 없애려</b> 함. 승인 없는 실행은 소유자가 조직 설정으로 막았고, 지침 문구는 그 설정을 바꾸는 수단이 아님.",
    "<b>E:</b> 모델을 바꿔도 커넥터에 허용된 동작은 그대로임. 승인 단계는 조직 설정이 정함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "승인 없는 실행을 누가 막아 두었는지, 그 설정을 바꿀 권한이 누구에게 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "5.2",
  "lvl": "실전",
  "q": "A customer experience manager wants to add last quarter's complaint export to a Project's files so Claude can find recurring issues. The export includes customer names, phone numbers, booking references and free-text complaints, some of which mention medical conditions. Only the issue patterns matter for this analysis. The company has a data classification policy that covers customer records. What should the manager do FIRST?",
  "ko": "고객경험 매니저가 지난 분기 불만 접수 내보내기 파일을 프로젝트 파일에 올려 Claude가 반복되는 문제를 찾게 하려 함. 파일에는 고객 이름, 전화번호, 예약 번호, 자유 서술 불만 내용이 있고 일부에는 건강 상태가 적혀 있음. 이 분석에 필요한 것은 문제 유형의 패턴뿐임. 회사에는 고객 기록에 적용되는 데이터 분류 정책이 있음. 매니저가 가장 먼저 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Check the policy for this kind of data, and keep the names, phone numbers, booking references and health details but limit access.",
    "ko": "이런 데이터에 관한 정책을 확인하고, 이름, 전화번호, 예약 번호, 건강 관련 내용은 그대로 둔 채 열람 권한만 제한하기"
   },
   {
    "t": "Upload the full export now, and ask Claude to remove names, phone numbers, booking references and health details first.",
    "ko": "지금 파일 전체를 올리고, Claude에게 이름, 전화번호, 예약 번호, 건강 관련 내용부터 지워 달라고 요청하기"
   },
   {
    "t": "Upload the full export now, and add an instruction telling Claude not to remember any names, phone numbers or health details.",
    "ko": "지금 파일 전체를 올리고, 이름, 전화번호, 건강 관련 내용은 기억하지 말라는 지침을 추가하기"
   },
   {
    "t": "Check the policy for this kind of data, and remove names, phone numbers, booking references and health details before uploading.",
    "ko": "이런 데이터에 관한 정책을 확인하고, 올리기 전에 이름, 전화번호, 예약 번호, 건강 관련 내용을 지우기",
    "ok": true
   }
  ],
  "explain": {
   "good": "분석에 필요한 것은 문제 유형의 패턴뿐인데 파일에는 이름, 연락처, 건강 관련 내용이 있음. 업로드 전에 민감도를 분류하고 정책을 확인한 뒤, 필요 없는 식별 정보를 먼저 지워야 함.",
   "wrongs": [
    "<b>A:</b> 정책 확인은 맞지만 <b>열람 권한만 제한</b>하고 식별 정보는 그대로 올림. 보는 사람을 줄여도 식별 정보를 올린다는 사실은 바뀌지 않음.",
    "<b>B:</b> 지울 항목은 맞지만 지우는 시점이 <b>올린 뒤</b>임. 올리는 순간 원본이 이미 공유된 상태임.",
    "<b>C:</b> 지시는 데이터가 전송되는 것을 막지 못함. 식별 정보와 건강 관련 내용이 그대로 올라감."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "식별 정보를 처리하는 시점이 업로드 전인지 후인지, 그리고 이 분석에 그 정보가 필요한지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "5.3",
  "lvl": "기초",
  "q": "An e-commerce copywriter uses a Project to write product descriptions. For the December sale, a teammate added a line to the Project's instructions: \"Mention the holiday discount in every description.\" The sale ended two weeks ago, and new descriptions still mention the discount. Next month there will be a separate weekend promotion for one product line only. What should the copywriter do next?",
  "ko": "이커머스 카피라이터가 프로젝트로 상품 설명을 씀. 12월 할인 행사 때 한 팀원이 프로젝트 지침에 \"모든 설명에 연말 할인을 언급할 것\"이라는 문장을 추가함. 행사는 2주 전에 끝났는데 새 상품 설명에 여전히 할인이 언급됨. 다음 달에는 한 제품군에만 해당하는 주말 행사가 따로 있음. 카피라이터는 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Remove the discount line from the instructions, and save the weekend promotion to memory so Claude applies it when relevant.",
    "ko": "지침에서 할인 문장을 지우고, 주말 행사는 메모리에 저장해 Claude가 관련 있을 때 적용하게 하기"
   },
   {
    "t": "Remove the discount line from the instructions, and give promotion details in the request only for the descriptions they apply to.",
    "ko": "지침에서 할인 문장을 지우고, 행사 내용은 해당하는 상품 설명을 요청할 때만 그 요청에 적기",
    "ok": true
   },
   {
    "t": "Remove the discount line from the instructions, and upload the weekend promotion brief to the Project's files for next month.",
    "ko": "지침에서 할인 문장을 지우고, 주말 행사 안내문을 다음 달 동안 프로젝트 파일로 올려 두기"
   },
   {
    "t": "Keep the discount line in the instructions, and add a new line telling Claude to ignore it now that the December sale has ended for good.",
    "ko": "할인 문장은 지침에 두고, 12월 행사가 완전히 끝났으니 그 문장은 무시하라는 문장을 새로 추가하기"
   }
  ],
  "explain": {
   "good": "할인 문장은 12월 행사 기간에만 해당하는 일회성 조건인데 모든 대화에 적용되는 지침에 들어가 행사 뒤의 결과까지 바꿈. 특정 요청에만 해당하는 조건은 그 요청에 쓰고, 지침에는 매번 지킬 규칙만 둠.",
   "wrongs": [
    "<b>A:</b> 지침에서 지우는 것은 맞지만 다음 행사를 <b>메모리</b>에 맡김. 언제 적용될지 보장이 없고, 한 제품군만의 조건이 다른 설명에 섞이거나 행사 뒤에도 남을 수 있음.",
    "<b>C:</b> 지우는 것은 맞지만 다음 행사를 <b>프로젝트 파일</b>로 올림. 모든 대화가 참조하는 자료라 해당하지 않는 제품군 설명에도 섞일 수 있음.",
    "<b>D:</b> 낡은 문장을 그대로 두고 <b>'무시할 것' 문장을 덧붙임</b>. 낡은 항목이 남아 계속 영향을 줌."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "할인 문장이 매번 지킬 규칙인지, 특정 요청에만 해당하는 조건인지 생각할 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "5.3",
  "lvl": "실전",
  "q": "A market research analyst uses a Project whose instructions fix a table format for each competitor profile: five columns, with sources in the last column. She has been working in one conversation all afternoon, profiling thirty competitors one after another. The first twenty profiles followed the format exactly. Since then, columns have been dropped and sources left out, although she has changed nothing. New conversations in the Project still follow the format. What should she do next?",
  "ko": "시장조사 분석가가 쓰는 프로젝트의 지침은 경쟁사 프로필마다 표 형식을 고정해 둠. 열이 다섯 개이고 마지막 열에 출처를 적는 형식임. 분석가는 오후 내내 한 대화에서 경쟁사 30곳의 프로필을 차례로 만들고 있음. 처음 20개는 형식을 정확히 따름. 그 뒤로는 아무것도 바꾸지 않았는데 열이 빠지고 출처가 누락됨. 같은 프로젝트의 새 대화에서는 여전히 형식이 지켜짐. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Ask Claude to summarize the decisions so far and the remaining competitors, then continue in this conversation with the summary on top.",
    "ko": "Claude에게 지금까지의 결정 사항과 남은 경쟁사를 요약받은 뒤, 그 요약을 맨 위에 두고 지금 대화에서 이어 가기"
   },
   {
    "t": "Ask Claude to summarize the decisions so far and the remaining competitors, then continue in a new conversation in the same Project.",
    "ko": "Claude에게 지금까지의 결정 사항과 남은 경쟁사를 요약받은 뒤, 같은 프로젝트의 새 대화에서 이어 가기",
    "ok": true
   },
   {
    "t": "Continue in this same conversation, and paste the table format again before each of the remaining competitors in the Project.",
    "ko": "지금 대화에서 계속하면서 남은 경쟁사마다 시작 전에 표 형식을 다시 붙여넣기"
   },
   {
    "t": "Ask a teammate to rewrite the Project's instructions with stricter wording about the five columns and the source column.",
    "ko": "동료에게 다섯 열과 출처 열에 관해 더 엄격한 문구로 프로젝트 지침을 다시 써 달라고 하기"
   }
  ],
  "explain": {
   "good": "새 대화에서는 형식이 지켜지므로 지침은 원인이 될 수 없음. 같은 대화의 후반부터 흐트러진 것은 대화가 길어져 앞부분이 요약될 수 있기 때문이라, 진행 상황을 요약받아 새 대화에서 이어 감.",
   "wrongs": [
    "<b>A:</b> 요약은 맞지만 <b>같은 대화에서</b> 이어 감. 대화 길이는 줄지 않아 같은 문제가 계속됨.",
    "<b>C:</b> 같은 대화에서 <b>지시를 반복</b>함. 대화가 계속 길어져 원인이 그대로 남음.",
    "<b>D:</b> 새 대화에서 지침이 잘 지켜지고 있어 지침은 원인이 아님. 문구를 고쳐도 긴 대화의 문제는 남음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "형식이 언제부터 흐트러졌는지, 새 대화에서는 어떤지 비교할 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "5.4",
  "lvl": "기초",
  "q": "A budget analyst at a city government formats quarterly spending summaries with a Skill that a colleague in the finance office shared with her. This week her summaries suddenly put the variance column first instead of last, although she changed nothing in her Project. The colleague mentions that he updated the Skill on Monday for a new council request. Her own readers still expect the old layout. What should the analyst do FIRST?",
  "ko": "시청의 예산 분석가가 재무과 동료가 공유해 준 스킬로 분기별 지출 요약 서식을 만듦. 분석가는 프로젝트에서 아무것도 바꾸지 않았는데 이번 주부터 요약에서 차이 열이 맨 뒤 대신 맨 앞에 나옴. 동료는 의회의 새 요청에 맞춰 월요일에 스킬을 고쳤다고 말함. 분석가의 독자들은 여전히 예전 배치를 기대함. 분석가가 가장 먼저 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Check whether the updated layout fits her own readers' needs, and edit the shared Skill herself to move the column back to last.",
    "ko": "바뀐 배치가 자기 독자의 필요에 맞는지 확인하고, 공유받은 스킬을 직접 고쳐 차이 열을 다시 맨 뒤로 옮기기"
   },
   {
    "t": "Check whether the updated layout fits her own readers' needs, and wait for the Skill to change back once the council request is done.",
    "ko": "바뀐 배치가 자기 독자의 필요에 맞는지 확인하고, 의회 요청이 끝나면 스킬이 원래대로 돌아오기를 기다리기"
   },
   {
    "t": "Add a line to her Project's instructions telling Claude to put the variance column last, overriding the Skill on every run.",
    "ko": "차이 열을 맨 뒤에 두라는 문장을 프로젝트 지침에 추가해 매번 스킬을 덮어쓰게 하기"
   },
   {
    "t": "Check whether the updated layout fits her own readers' needs, and raise the mismatch with the colleague who owns the Skill.",
    "ko": "바뀐 배치가 자기 독자의 필요에 맞는지 확인하고, 맞지 않는 점을 스킬 소유자인 동료에게 알리기",
    "ok": true
   }
  ],
  "explain": {
   "good": "동료가 공유한 스킬은 소유자가 고치면 다음 사용 때 자동으로 반영되고, 받은 사람은 고칠 수 없음. 그래서 바뀐 결과가 자기 업무에 맞는지 확인하고, 맞지 않으면 소유자에게 알림.",
   "wrongs": [
    "<b>A:</b> 확인은 맞지만 다음 단계가 <b>공유받은 스킬을 직접 고치기</b>임. 공유받은 스킬은 받은 사람이 고칠 수 없음.",
    "<b>B:</b> 확인은 맞지만 다음 단계가 <b>저절로 돌아오기를 기다리기</b>임. 스킬은 소유자가 다시 고치기 전까지 바뀐 상태로 쓰임.",
    "<b>C:</b> 스킬 결과를 <b>매번 지침으로 보정</b>함. 스킬과 지침이 부딪쳐 결과가 흔들리고, 원인은 소유자가 바꾼 스킬에 그대로 있음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "그 스킬을 누가 소유하고 있는지, 받은 사람이 할 수 있는 일이 무엇인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "5.4",
  "lvl": "실전",
  "multi": 2,
  "q": "A procurement team's Project drafts purchase recommendation memos with a Skill the team lead uploaded herself last year. In March the company replaced its memo template, and in April final approval moved from the department head to the finance director. Memos now use the old template layout and route approval to the department head. The instructions describe the approval routing, the files hold only current price lists, and project memory has no entries about approvals. Which TWO actions address the causes? (Select TWO.)",
  "ko": "구매팀 프로젝트가 팀 리드가 작년에 직접 올린 스킬로 구매 추천 메모 초안을 씀. 3월에 회사가 메모 양식을 바꿨고, 4월에는 최종 승인권자가 부서장에서 재무 이사로 바뀜. 지금 메모는 예전 양식 배치를 쓰고 승인 요청을 부서장에게 보냄. 지침에는 승인 경로가 적혀 있고, 파일에는 현재 가격표만 있고, 프로젝트 메모리에는 승인 관련 항목이 없음. 원인을 해결하는 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Update project memory so it names the finance director as the approver, then check the next few memos.",
    "ko": "프로젝트 메모리에 재무 이사를 승인권자로 넣고, 다음 메모 몇 건을 확인하기"
   },
   {
    "t": "Edit the Skill the lead uploaded so it follows the March template, upload it again, and compare a few memos with the template.",
    "ko": "리드가 올린 스킬을 3월 양식에 맞게 고쳐 다시 올리고, 메모 몇 건을 양식과 대조하기",
    "ok": true
   },
   {
    "t": "Upload the March template to the Project's files, and leave the Skill the lead uploaded as it is so Claude can reconcile the two.",
    "ko": "3월 양식을 프로젝트 파일에 올리고, 리드가 올린 스킬은 그대로 두어 Claude가 둘을 맞춰 쓰게 하기"
   },
   {
    "t": "Update the approval routing in the instructions so it names the finance director, then check the next few memos.",
    "ko": "지침의 승인 경로를 재무 이사로 고치고, 다음 메모 몇 건을 확인하기",
    "ok": true
   },
   {
    "t": "Wait for the Skill to update itself to the March template, since the company has already published the new layout.",
    "ko": "회사가 이미 새 양식을 공개했으므로 스킬이 3월 양식으로 스스로 바뀌기를 기다리기"
   }
  ],
  "explain": {
   "good": "예전 양식 배치는 리드가 직접 올린 스킬에서 오고, 직접 올린 스킬은 사용자가 고쳐 다시 올려야 바뀜. 승인 경로는 지침에 적혀 있고 파일과 메모리에는 관련 내용이 없으므로 지침을 고침.",
   "wrongs": [
    "<b>A:</b> 승인권자를 고치는 방향은 맞지만 위치가 <b>메모리</b>임. 승인 경로는 지침에 있으므로 지침의 예전 경로가 계속 영향을 줌.",
    "<b>C:</b> 새 양식을 <b>파일로만</b> 올리고 스킬은 그대로 둠. 스킬 절차가 예전 양식을 따르는 원인이 남음.",
    "<b>E:</b> 직접 올린 스킬은 자동으로 바뀌지 않음. 사용자가 고쳐 다시 올려야 함."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "두 증상을 하나씩 떼어, 각 정보가 지침, 파일, 스킬, 메모리 중 어디에 있는지 지워 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "5.4",
  "lvl": "실전",
  "q": "A product manager tells her team that the roadmap Project \"has degraded.\" In a brand-new conversation she typed, \"Summarize the roadmap for the board,\" and the very first response was a four-page technical summary when she wanted one page of business outcomes. She has never stated that preference anywhere. The instructions and files were reviewed last week and are current, and other requests in the Project work as expected. What is the MOST likely cause, and the fix?",
  "ko": "제품 매니저가 팀에 로드맵 프로젝트의 품질이 \"떨어졌다\"고 말함. 완전히 새 대화에서 \"이사회용으로 로드맵을 요약해 줘\"라고 입력했는데, 첫 응답부터 4쪽짜리 기술 요약이 나옴. 매니저가 원한 것은 사업 성과 중심의 한 쪽 요약이었음. 매니저는 이 선호를 어디에도 적은 적이 없음. 지침과 파일은 지난주에 점검해 최신 상태이고, 이 프로젝트의 다른 요청은 기대대로 작동함. 가장 가능성 높은 원인과 해결책은 무엇인가?",
  "opts": [
   {
    "t": "The request left out the audience's needs and the length, so she should state one page of business outcomes in this request.",
    "ko": "요청에 독자의 필요와 길이가 빠졌으므로 이번 요청에 사업 성과 중심의 한 쪽 분량을 밝혀야 함",
    "ok": true
   },
   {
    "t": "The instructions left out the audience's needs and the length, so she should add one page of business outcomes for all requests.",
    "ko": "지침에 독자의 필요와 길이가 빠졌으므로 모든 요청에 사업 성과 중심의 한 쪽 분량을 적용하도록 지침에 추가해야 함"
   },
   {
    "t": "The project memory left out the audience's needs and the length, so she should ask Claude to remember one page of business outcomes.",
    "ko": "프로젝트 메모리에 독자의 필요와 길이가 빠졌으므로 Claude에게 사업 성과 중심의 한 쪽 분량을 기억해 달라고 해야 함"
   },
   {
    "t": "The model has degraded over time in this Project, so she should switch to a higher tier for summaries meant for the board.",
    "ko": "이 프로젝트에서 모델 성능이 시간이 지나며 떨어졌으므로 이사회용 요약에는 상위 모델로 바꿔야 함"
   }
  ],
  "explain": {
   "good": "새 대화의 첫 응답부터 원하는 조건이 빠졌고, 설정은 지난주 점검해 최신이며 다른 요청은 잘 됨. 증상이 첫 응답부터 나오면 요청에 정보가 빠진 명세 부족이므로 이번 요청에 독자와 길이를 밝힘.",
   "wrongs": [
    "<b>B:</b> 빠진 조건은 맞지만 <b>모든 요청에 적용되는 지침</b>에 넣음. 이사회 요약에만 해당하는 조건이라 다른 요청의 결과까지 한 쪽으로 바뀜.",
    "<b>C:</b> 빠진 조건은 맞지만 <b>메모리</b>에 맡김. 원인은 이번 요청에 조건을 밝히지 않은 것이고, 메모리는 매번 적용된다는 보장도 없음.",
    "<b>D:</b> 다른 요청은 잘 되고 첫 응답부터 문제가 나왔으므로 모델 성능 저하로 볼 근거가 없음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "문제가 대화의 어느 시점에 나타났는지, 그 조건을 어디에든 적은 적이 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "5.1",
  "lvl": "기초",
  "q": "An IT support lead set up a Project to draft answers to employee laptop questions. Answers varied from person to person, so she added an instruction: \"Answer from the official troubleshooting guide and cite the section number.\" The next answers include section numbers, but several of those sections do not exist, and some steps differ from the guide. The Project's files are empty; the guide lives only on the network's intranet. What should she do next?",
  "ko": "IT 지원 리드가 직원 노트북 문의 답변 초안을 쓰는 프로젝트를 만듦. 답변이 사람마다 달라서 \"공식 문제 해결 가이드를 근거로 답하고 해당 절 번호를 밝힐 것\"이라는 지침을 추가함. 이후 답변에는 절 번호가 붙었지만 그중 몇 개는 존재하지 않는 절이고, 일부 단계는 가이드와 다름. 프로젝트 파일은 비어 있고 가이드는 사내 인트라넷에만 있음. 리드는 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Upload the current troubleshooting guide to the Project's files, remove the instruction, and check a few answers against the guide.",
    "ko": "현재 문제 해결 가이드를 프로젝트 파일에 올리고, 지침은 지우고, 답변 몇 건을 가이드와 대조하기"
   },
   {
    "t": "Keep the Project's files empty, reword the instruction more strictly, and check a few answers against the guide on the intranet.",
    "ko": "프로젝트 파일은 비워 두고, 지침 문구를 더 엄격하게 고치고, 답변 몇 건을 인트라넷의 가이드와 대조하기"
   },
   {
    "t": "Upload the current troubleshooting guide to the Project's files, keep the instruction, and check a few answers against the guide.",
    "ko": "현재 문제 해결 가이드를 프로젝트 파일에 올리고, 지침은 유지하고, 답변 몇 건을 가이드와 대조하기",
    "ok": true
   },
   {
    "t": "Paste the guide into a chat and ask Claude to remember its section numbers, and keep the instruction exactly as it is.",
    "ko": "가이드를 대화에 붙여넣고 Claude에게 절 번호를 기억해 달라고 한 뒤, 지침은 그대로 두기"
   }
  ],
  "explain": {
   "good": "규칙은 있지만 그 규칙이 쓸 근거 자료가 지식 기반에 없어 Claude가 인용할 자료 없이 절 번호를 만들어 냄. 가이드를 올려 규칙과 자료를 짝으로 맞추고, 몇 건을 원문과 대조해 확인함.",
   "wrongs": [
    "<b>A:</b> 가이드 업로드는 맞지만 <b>지침을 지움</b>. 자료만 있고 사용 규칙이 없으면 어떤 답변은 가이드를 쓰고 어떤 답변은 쓰지 않음.",
    "<b>B:</b> 자료 없이 <b>지침 문구만 강하게</b> 고침. 인용할 근거 문서가 없어 같은 문제가 계속됨.",
    "<b>D:</b> 가이드 전체를 <b>메모리</b>에 맡김. 메모리는 정해진 원문 자료를 매번 정확히 떠올린다는 보장이 없음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "지침이 근거로 삼으라고 한 자료가 지금 프로젝트 안에 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "5.1",
  "lvl": "실전",
  "q": "A research director runs six client Projects herself. Each Project's instructions contain the same seven-step routine for turning interview notes into a synthesis report. Last month the team revised step four, and she updated four of the six Projects; the other two still produce reports with the old step. Several more client Projects will start next quarter, and the routine is likely to change again. What is the MOST appropriate change?",
  "ko": "연구 책임자가 고객사 프로젝트 여섯 개를 직접 운영함. 프로젝트마다 지침에 인터뷰 메모를 종합 보고서로 바꾸는 같은 7단계 절차가 들어 있음. 지난달 팀이 4단계를 고쳤고 책임자는 여섯 중 네 개를 고침. 나머지 두 개는 아직 예전 단계로 보고서를 만듦. 다음 분기에 고객사 프로젝트가 몇 개 더 생기고, 절차는 또 바뀔 가능성이 높음. 가장 적절한 변경은 무엇인가?",
  "opts": [
   {
    "t": "Build the seven-step routine once as a Skill, and keep the routine text in every Project's instructions as a backup.",
    "ko": "7단계 절차를 스킬로 한 번 만들고, 절차 문구는 예비용으로 모든 프로젝트 지침에 남겨 두기"
   },
   {
    "t": "Upload the seven-step routine as a file to each Project, and remove the routine text from every Project's instructions.",
    "ko": "7단계 절차를 프로젝트마다 파일로 올리고, 모든 프로젝트 지침에서 절차 문구를 지우기"
   },
   {
    "t": "Update the routine in the remaining two Projects now, and copy it into each new Project's instructions as it starts.",
    "ko": "남은 두 프로젝트의 절차를 지금 고치고, 새 프로젝트가 생길 때마다 지침에 절차를 복사해 넣기"
   },
   {
    "t": "Build the seven-step routine once as a Skill, and remove the routine text from every Project's instructions.",
    "ko": "7단계 절차를 스킬로 한 번 만들고, 모든 프로젝트 지침에서 절차 문구를 지우기",
    "ok": true
   }
  ],
  "explain": {
   "good": "같은 절차를 여러 프로젝트 지침에 복사해 두면 바뀔 때마다 모든 곳을 고쳐야 하고 빠진 곳이 생김. 스킬은 계정 단위라 한 번 고치면 모든 프로젝트에서 같은 절차를 쓰고, 지침에 남은 예전 절차는 지워야 스킬과 부딪치지 않음.",
   "wrongs": [
    "<b>A:</b> 스킬로 만드는 것은 맞지만 <b>지침의 절차 문구를 남김</b>. 두 프로젝트에는 예전 단계가 그대로 있어 스킬과 부딪침.",
    "<b>B:</b> 지침에서 빼는 것은 맞지만 절차를 <b>참고 파일</b>로 올림. 단계가 지켜진다는 보장이 없고, 바뀔 때마다 프로젝트마다 파일을 바꿔야 함.",
    "<b>C:</b> 이번 누락은 메우지만 <b>복사하는 방식</b>이 그대로라 다음 변경 때 같은 누락이 다시 생김."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "같은 절차가 몇 군데에 복사되어 있는지, 절차가 바뀔 때 무엇이 빠지는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "5.2",
  "lvl": "기초",
  "q": "A recruiter connected Gmail, Google Drive and her calendar to Claude during a three-month hiring sprint, when Claude searched candidate emails and helped schedule interviews. The sprint has ended. Her only ongoing task is a weekly summary of interview scorecards stored in one Drive folder. During the team's monthly setup check, she reviews which services are connected. What is the MOST appropriate action?",
  "ko": "채용 담당자가 석 달간의 집중 채용 기간에 Gmail, Google Drive, 캘린더를 Claude에 연결함. 그때 Claude는 지원자 메일을 검색하고 면접 일정 잡는 일을 도움. 집중 채용 기간은 끝났고, 지금 계속하는 일은 드라이브 폴더 하나에 있는 면접 평가표의 주간 요약뿐임. 팀의 월간 설정 점검 때 담당자가 연결된 서비스를 살펴봄. 가장 적절한 조치는 무엇인가?",
  "opts": [
   {
    "t": "Keep Google Drive, Gmail and the calendar connected, since the next hiring sprint may need them all again in a few months.",
    "ko": "몇 달 뒤 다음 집중 채용 기간에 다시 필요할 수 있으므로 Google Drive, Gmail, 캘린더를 모두 연결해 두기"
   },
   {
    "t": "Keep Google Drive connected for the scorecard summary, and add an instruction telling Claude not to open Gmail or the calendar.",
    "ko": "평가표 요약을 위해 Google Drive는 연결해 두고, Gmail과 캘린더는 열지 말라는 지침을 추가하기"
   },
   {
    "t": "Keep Google Drive connected for the scorecard summary, and disconnect Gmail and the calendar until a task needs them again.",
    "ko": "평가표 요약을 위해 Google Drive는 연결해 두고, Gmail과 캘린더는 다시 필요한 작업이 생길 때까지 연결을 해제하기",
    "ok": true
   },
   {
    "t": "Disconnect Google Drive, Gmail and the calendar, and paste the scorecards into the chat by hand each week instead.",
    "ko": "Google Drive, Gmail, 캘린더를 모두 해제하고, 대신 매주 평가표를 대화에 직접 붙여넣기"
   }
  ],
  "explain": {
   "good": "최소 권한은 작업이 바뀌면 다시 판단함. 지금 작업에는 드라이브 폴더만 필요하므로 메일과 캘린더 연결은 노출 범위만 넓힘. 다음 채용 기간에 필요해지면 그때 다시 연결함.",
   "wrongs": [
    "<b>A:</b> 쓰지 않는 서비스를 <b>나중을 대비해</b> 모두 연결해 둠. 노출 범위만 넓어짐.",
    "<b>B:</b> 드라이브는 맞지만 메일과 캘린더를 <b>지침 문구로 막으려</b> 함. 지시는 접근을 통제하는 수단이 아니고 연결 범위는 그대로임.",
    "<b>D:</b> 필요한 드라이브 연결까지 해제해 매주 사람이 붙여넣는 반복이 생김. 접근은 작업에 필요한 만큼은 줌."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "지금 계속하는 작업에 실제로 필요한 서비스가 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "5.2",
  "lvl": "실전",
  "multi": 2,
  "q": "A facilities manager at a hospital network runs a Project that answers staff questions about building safety procedures. The safety manual is revised every quarter, and reviewers circulate marked-up drafts before each final version. Last quarter, Claude quoted an evacuation step from a reviewer's draft that never became final, and two old manuals are still in the files. The manager wants a routine that keeps the Project's files trustworthy. Which TWO practices should the routine include? (Select TWO.)",
  "ko": "병원 네트워크의 시설 관리자가 직원들의 건물 안전 절차 문의에 답하는 프로젝트를 운영함. 안전 매뉴얼은 분기마다 개정되고, 확정본이 나오기 전에 검토자들이 수정 표시를 한 초안을 돌림. 지난 분기에 Claude가 확정되지 않은 검토자 초안의 대피 단계를 인용했고, 예전 매뉴얼 두 개도 아직 파일에 있음. 관리자는 프로젝트 파일을 믿을 수 있게 유지하는 정기 절차를 원함. 이 절차에 넣어야 할 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Upload only the final manual each quarter, and leave the reviewers' marked-up drafts out of the Project's files.",
    "ko": "분기마다 확정된 매뉴얼만 올리고, 검토자들이 수정 표시를 한 초안은 프로젝트 파일에 올리지 않기",
    "ok": true
   },
   {
    "t": "Upload the final manual and the reviewers' marked-up drafts each quarter, and add an instruction to prefer the final.",
    "ko": "분기마다 확정 매뉴얼과 검토자들의 수정 표시 초안을 함께 올리고, 확정본을 우선하라는 지침을 추가하기"
   },
   {
    "t": "Delete the previous manual on the same day the new final is uploaded, and put the effective date in the file name.",
    "ko": "새 확정본을 올린 날 이전 매뉴얼을 지우고, 파일 이름에 시행일을 적기",
    "ok": true
   },
   {
    "t": "Delete the previous manual at the end of the quarter once staff know the new one, and put the effective date in the file name.",
    "ko": "직원들이 새 매뉴얼에 익숙해지는 분기 말에 이전 매뉴얼을 지우고, 파일 이름에 시행일을 적기"
   },
   {
    "t": "Ask Claude to remember which manual is current each quarter, so it picks the right file whenever versions overlap.",
    "ko": "분기마다 어느 매뉴얼이 현행본인지 Claude에게 기억해 달라고 해서 버전이 겹칠 때 맞는 파일을 고르게 하기"
   }
  ],
  "explain": {
   "good": "초안 문구가 결과에 섞이지 않으려면 확정본만 올리고, 같은 주제에는 현재 파일 하나만 두어야 함. 새 버전을 올린 날 이전 버전을 지우고 파일 이름에 기준 시점을 적으면 어떤 파일이 기준인지 사람이 관리하기 쉬움.",
   "wrongs": [
    "<b>B:</b> 확정본을 올리는 것은 맞지만 <b>초안을 함께 올리고 지침으로 우선순위</b>를 정함. 지시는 초안 문구가 인용되는 것을 확실히 막지 못함.",
    "<b>D:</b> 이전 버전을 지우는 것은 맞지만 시점이 <b>분기 말</b>임. 그동안 두 버전이 함께 있어 이전 내용이 인용될 수 있음.",
    "<b>E:</b> 어떤 파일이 기준인지는 사람이 관리함. 메모리에 맡기면 매번 맞게 고른다는 보장이 없고 버전이 겹치는 원인도 그대로임."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "올리는 파일의 종류와 이전 버전을 지우는 시점을 각각 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "5.2",
  "lvl": "실전",
  "q": "A regional sales manager connected Google Drive so Claude could summarize the quarterly forecasts kept in a finance folder. Claude keeps saying it cannot find the folder. He disconnected and reconnected the connector, but nothing changed. When he opens Drive himself, the finance folder does not appear in his list, because it belongs to the finance team and was never shared with him. What should he do next?",
  "ko": "지역 영업 매니저가 재무 폴더에 있는 분기 전망 자료를 Claude가 요약하도록 Google Drive를 연결함. Claude는 계속 그 폴더를 찾을 수 없다고 답함. 매니저는 커넥터 연결을 해제했다가 다시 연결했지만 달라진 것이 없음. 매니저가 직접 드라이브를 열어 봐도 재무 폴더는 목록에 없음. 그 폴더는 재무팀 소유이고 매니저에게 공유된 적이 없기 때문임. 매니저는 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Ask a colleague who can open the folder to send him copies of its files, then ask Claude to summarize the forecasts from them.",
    "ko": "그 폴더를 열 수 있는 동료에게 파일 사본을 보내 달라고 하고, 그 사본으로 Claude에게 요약을 요청하기"
   },
   {
    "t": "Ask the finance team to grant him access to the folder through Drive, then ask Claude to summarize the forecasts again.",
    "ko": "재무팀에 드라이브에서 그 폴더 접근 권한을 요청하고, 권한을 받은 뒤 Claude에게 다시 요약을 요청하기",
    "ok": true
   },
   {
    "t": "Ask the IT team to fix the connector fault so Claude can see every company folder, then ask Claude to summarize the forecasts again.",
    "ko": "Claude가 회사의 모든 폴더를 볼 수 있도록 IT팀에 커넥터 결함 수리를 요청하고, 그 뒤 다시 요약을 요청하기"
   },
   {
    "t": "Write a stronger prompt telling Claude to search the whole company Drive, then have it summarize whatever forecasts it finds.",
    "ko": "회사 드라이브 전체를 찾아보라는 더 강한 프롬프트를 쓰고, 찾아낸 전망 자료를 무엇이든 요약하게 하기"
   }
  ],
  "explain": {
   "good": "Claude는 커넥터를 통해 사용자 본인에게 허용된 범위의 자료만 볼 수 있음. 매니저 본인도 그 폴더를 볼 수 없으므로 커넥터를 다시 연결해도 달라지지 않고, 폴더를 소유한 재무팀에 정식으로 접근 권한을 받아야 함.",
   "wrongs": [
    "<b>A:</b> 자료를 얻는 경로가 <b>권한 있는 동료의 사본</b>임. 폴더를 소유한 재무팀이 정한 공유 범위를 우회하게 됨.",
    "<b>C:</b> 커넥터 결함으로 보고 <b>회사 전체 폴더 접근</b>을 기대함. Claude는 사용자에게 허용된 자료만 보므로 결함이 아니고, 그런 접근은 필요 이상으로 넓음.",
    "<b>D:</b> 프롬프트를 바꿔도 사용자에게 허용되지 않은 폴더는 보이지 않음. 원인은 권한에 있음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "매니저 본인이 그 폴더를 볼 수 있는지, Claude가 커넥터로 볼 수 있는 범위가 어디까지인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "5.3",
  "lvl": "기초",
  "q": "A support operations lead is setting up a new Project that agents will start using on Monday to draft replies to warranty claims. Replies will quote coverage end dates and repair costs to customers. The warranty policy will be uploaded as a file. A teammate suggests launching with tone rules only and adding accuracy rules after the first week's reviews show what goes wrong. What should the lead do before Monday?",
  "ko": "고객지원 운영 리드가 월요일부터 상담원들이 보증 청구 답장 초안을 쓸 새 프로젝트를 설정 중임. 답장에는 보증 만료일과 수리 비용을 고객에게 적어 보냄. 보증 정책은 파일로 올릴 예정임. 한 팀원은 어조 규칙만으로 시작하고, 첫 주 검토에서 무엇이 틀리는지 보고 나서 정확성 규칙을 넣자고 제안함. 리드는 월요일 전에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Add rules to the instructions now: quote dates and costs only from the claim or the policy file, and write [check record] if neither has them.",
    "ko": "지금 지침에 규칙 추가하기: 날짜와 비용은 청구 내용이나 정책 파일에 있을 때만 쓰고, 둘 다 없으면 [기록 확인 필요]로 쓰기",
    "ok": true
   },
   {
    "t": "Add rules to the instructions after week one: quote dates and costs only from the claim or the policy file, and write [check record] otherwise.",
    "ko": "첫 주가 지난 뒤 지침에 규칙 추가하기: 날짜와 비용은 청구 내용이나 정책 파일에 있을 때만 쓰고, 아니면 [기록 확인 필요]로 쓰기"
   },
   {
    "t": "Add rules to the policy file now: quote dates and costs only from the claim or the policy file, and write [check record] if neither has them.",
    "ko": "지금 정책 파일에 규칙 추가하기: 날짜와 비용은 청구 내용이나 정책 파일에 있을 때만 쓰고, 둘 다 없으면 [기록 확인 필요]로 쓰기"
   },
   {
    "t": "Add a line to the instructions now asking that every reply be accurate and careful about each date and cost it mentions.",
    "ko": "지금 지침에 모든 답장이 언급하는 날짜와 비용마다 정확하고 신중하게 쓰라는 문장을 추가하기"
   }
  ],
  "explain": {
   "good": "고객 응대 프로젝트는 첫 대화 전에 금액과 날짜 처리 규칙을 지침에 넣어 둠. 사고가 난 뒤에 검증 규칙을 넣으면 그 전 답장은 이미 고객에게 나간 상태임.",
   "wrongs": [
    "<b>B:</b> 규칙 내용은 맞지만 시점이 <b>첫 주 이후</b>임. 그동안 근거 없는 날짜와 비용이 고객에게 나갈 수 있음.",
    "<b>C:</b> 규칙 내용은 맞지만 위치가 <b>정책 파일</b>임. 참고 자료에 넣은 행동 규칙은 모든 대화에 적용된다는 보장이 없음.",
    "<b>D:</b> 시점과 위치는 맞지만 '정확하고 신중하게'라는 <b>막연한 표현</b>임. 근거가 없을 때 어떻게 할지 정해지지 않음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "검증 규칙을 넣는 시점과 위치, 그리고 그 규칙이 확인 가능한 조건인지 각각 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "5.3",
  "lvl": "실전",
  "q": "A marketing team's campaign-planning Project keeps proposing paid social ads. In last Tuesday's leadership meeting, the company froze all paid media spending for the rest of the year. Since then two planners have each typed \"no paid media\" into their own chats, but a third planner's plan this morning again included paid ads. The meeting minutes cover many other topics and sit in a shared folder that is not connected to Claude. What is the MOST appropriate change?",
  "ko": "마케팅팀의 캠페인 기획 프로젝트가 계속 유료 소셜 광고를 제안함. 지난 화요일 경영진 회의에서 회사는 올해 남은 기간의 유료 매체 지출을 모두 동결함. 그 뒤 기획자 두 명은 각자 대화에 \"유료 매체 제외\"라고 입력해 왔지만, 오늘 아침 세 번째 기획자의 계획에는 다시 유료 광고가 들어감. 회의록은 다른 안건도 많이 담고 있고 Claude에 연결되지 않은 공유 폴더에 있음. 가장 적절한 변경은 무엇인가?",
  "opts": [
   {
    "t": "Add the paid-media freeze to each planner's chats as a reminder, so that every planner's conversation starts with it.",
    "ko": "유료 매체 동결을 기획자마다 각자 대화에 상기 문구로 넣어 모든 기획자의 대화가 그 내용에서 시작하게 하기"
   },
   {
    "t": "Add the meeting minutes to the Project's files, and leave the instructions as they are so that Claude can find the freeze.",
    "ko": "회의록을 프로젝트 파일에 올리고, Claude가 동결 내용을 찾을 수 있으므로 지침은 그대로 두기"
   },
   {
    "t": "Add the paid-media freeze to the Project's instructions as a rule, so that every planner's conversation starts with it.",
    "ko": "유료 매체 동결을 프로젝트 지침에 규칙으로 추가해 모든 기획자의 대화가 그 규칙에서 시작하게 하기",
    "ok": true
   },
   {
    "t": "Wait for project memory to pick up the freeze from the planners' repeated reminders, and leave the instructions as they are.",
    "ko": "기획자들이 반복해 입력한 내용을 프로젝트 메모리가 익힐 때까지 기다리고, 지침은 그대로 두기"
   }
  ],
  "explain": {
   "good": "광고비 동결은 Claude가 스스로 알 수 없는 새 제약이고 지금은 일부 기획자의 입력에만 있음. 설정 추가 원칙대로 지침에 직접 한 줄 추가하면 모든 기획자의 대화가 처음부터 따름.",
   "wrongs": [
    "<b>A:</b> 넣을 내용은 맞지만 위치가 <b>각자의 대화</b>임. 이미 세 번째 기획자가 빠뜨렸듯이 사람의 기억에 의존함.",
    "<b>B:</b> 회의록을 올리지만 <b>사용 규칙이 없음</b>. 다른 안건이 많은 자료에서 Claude가 매번 동결을 근거로 쓴다는 보장이 없음.",
    "<b>D:</b> 메모리는 최선 노력 방식이라 매번, 모든 기획자의 대화에 적용된다는 보장이 없음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "새로 정해진 제약을 Claude가 스스로 알 수 있는지, 지금 그 제약이 누구의 대화에만 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "5.4",
  "lvl": "기초",
  "q": "A finance team formats invoices with a Skill that the organization deployed to all staff. Since a tax rule changed last month, invoices drafted with the Skill still show the old tax field. An accounts specialist heard that a corrected version of the Skill exists but has not yet been approved for deployment. Several invoices go to clients every day. What should the specialist do FIRST?",
  "ko": "재무팀이 조직이 전 직원에게 배포한 스킬로 송장 서식을 만듦. 지난달 세금 규정이 바뀌었는데 이 스킬로 만든 송장에는 여전히 예전 세금 항목이 나옴. 회계 담당자는 고친 버전의 스킬이 있지만 아직 배포 승인을 받지 못했다고 들음. 매일 송장 여러 건이 고객사에 나감. 담당자가 가장 먼저 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Tell the person who manages the Skill's deployment about the old tax field, and keep checking that field until the new version is approved.",
    "ko": "스킬 배포 담당자에게 예전 세금 항목 문제를 알리고, 새 버전이 승인될 때까지 그 항목을 계속 직접 확인하기",
    "ok": true
   },
   {
    "t": "Tell the person who manages the Skill's deployment about the old tax field, and stop checking that field since a corrected version exists.",
    "ko": "스킬 배포 담당자에게 예전 세금 항목 문제를 알리고, 고친 버전이 있으니 그 항목 확인은 그만두기"
   },
   {
    "t": "Edit the organization's Skill herself to fix the tax field, and tell the person who manages its deployment about the change afterward.",
    "ko": "조직의 스킬을 직접 고쳐 세금 항목을 바로잡고, 그 뒤에 배포 담당자에게 변경 사실을 알리기"
   },
   {
    "t": "Wait without reporting anything, since the corrected version will replace the old one automatically as soon as it is written.",
    "ko": "고친 버전이 만들어지는 즉시 예전 버전을 자동으로 대체할 것이므로 아무것도 알리지 않고 기다리기"
   }
  ],
  "explain": {
   "good": "조직이 배포한 스킬은 새 버전이 승인되어야 적용되고 그 전까지는 기존 버전이 쓰임. 문제가 보이면 배포 담당자에게 알리고, 승인 전까지 나가는 송장의 세금 항목은 사람이 계속 확인함.",
   "wrongs": [
    "<b>B:</b> 알리는 것은 맞지만 다음 단계가 <b>확인 중단</b>임. 승인 전까지는 기존 버전이 쓰여 예전 세금 항목이 계속 나옴.",
    "<b>C:</b> 고치는 사람이 <b>담당자 본인</b>임. 조직이 배포한 스킬은 승인을 거쳐 새 버전이 적용되므로 배포 담당자에게 알리는 것이 먼저임.",
    "<b>D:</b> 새 버전은 승인되어야 적용됨. 그 전까지 기존 버전이 쓰이므로 기다리기만 하면 틀린 송장이 계속 나감."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "조직이 배포한 스킬의 새 버전이 언제 적용되는지, 그 전까지 무엇이 쓰이는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "5.4",
  "lvl": "실전",
  "q": "An operations director's company merged with another firm and took a new name. Across her account, memory is full of the old company name, former teams, ended projects and a retired org chart, and it shows up in chats both inside and outside her Projects. She has reviewed the entries and found almost nothing worth keeping, though she wants a record of past decisions for the audit file. What is the MOST appropriate approach?",
  "ko": "운영 이사의 회사가 다른 회사와 합병하며 이름을 바꿈. 이사의 계정 전체 메모리가 예전 회사 이름, 예전 팀, 끝난 프로젝트, 폐기된 조직도로 가득하고, 이 내용이 프로젝트 안팎의 대화 모두에 나타남. 이사는 항목을 검토했고 남길 만한 것이 거의 없다고 판단함. 다만 감사 자료로 쓸 과거 결정 기록은 남기고 싶어 함. 가장 적절한 접근은 무엇인가?",
  "opts": [
   {
    "t": "Reset memory for the account right away, then add current facts back in the places they belong, since almost nothing is worth keeping.",
    "ko": "남길 것이 거의 없으므로 계정 메모리를 바로 재설정하고, 현재 사실을 맞는 위치에 다시 넣기"
   },
   {
    "t": "Export the memory to keep a record, then edit the entries in one Project only and leave the rest of the account's memory as it is.",
    "ko": "메모리를 내보내 기록을 남긴 뒤, 프로젝트 하나의 항목만 고치고 나머지 계정 메모리는 그대로 두기"
   },
   {
    "t": "Move all future work into incognito chats, so that the old company name and former teams stop appearing in her answers.",
    "ko": "앞으로의 작업을 모두 시크릿 채팅으로 옮겨 예전 회사 이름과 예전 팀이 답변에 나오지 않게 하기"
   },
   {
    "t": "Export the memory to keep a record, then reset memory for the account and add current facts back in the places they belong.",
    "ko": "메모리를 내보내 기록을 남긴 뒤, 계정 메모리를 재설정하고 현재 사실을 맞는 위치에 다시 넣기",
    "ok": true
   }
  ],
  "explain": {
   "good": "낡은 맥락이 계정 전체에 쌓였고 남길 항목도 거의 없어 메모리 재설정이 맞는 경우임. 재설정은 프로젝트 메모리까지 모든 메모리를 영구 삭제하고 되돌릴 수 없으므로 먼저 내보내 기록을 보관함.",
   "wrongs": [
    "<b>A:</b> 재설정은 맞지만 <b>내보내기를 건너뜀</b>. 되돌릴 수 없어 감사 자료로 남기려던 결정 기록까지 사라짐.",
    "<b>B:</b> 내보내기는 맞지만 고치는 범위가 <b>프로젝트 하나</b>임. 낡은 맥락은 계정 전체와 프로젝트 밖 대화에도 퍼져 있음.",
    "<b>C:</b> 시크릿 채팅은 프로젝트 밖의 대화 하나를 메모리와 기록에서 빼는 기능임. 이미 쌓인 메모리를 정리하는 수단이 아님."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "낡은 내용이 퍼진 범위와, 되돌릴 수 없는 조치 전에 남겨 둘 것이 있는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "5.4",
  "lvl": "실전",
  "multi": 2,
  "q": "A content lead's newsletter Project had produced flat drafts for weeks. Last Friday she rewrote the instructions, switched to a different model, and uploaded a new style guide, all at once. This week's drafts read better, but the product section now invents feature names that do not exist. She cannot tell which change helped or which caused the new problem. Which TWO steps are MOST appropriate next? (Select TWO.)",
  "ko": "콘텐츠 리드의 뉴스레터 프로젝트가 몇 주째 밋밋한 초안을 냄. 지난 금요일 리드는 지침을 다시 쓰고, 다른 모델로 바꾸고, 새 문체 가이드를 올리는 일을 한꺼번에 함. 이번 주 초안은 더 잘 읽히지만 제품 섹션에 존재하지 않는 기능 이름이 새로 들어감. 리드는 어떤 변경이 도움이 됐고 어떤 변경이 새 문제를 일으켰는지 알 수 없음. 다음에 할 가장 적절한 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Change all three settings back at once, and compare the next draft side by side with the drafts from before last Friday.",
    "ko": "세 가지 변경을 한꺼번에 되돌리고, 다음 초안을 지난 금요일 이전 초안과 비교하기"
   },
   {
    "t": "Keep all three changes in place, and add a fourth change to the instructions telling Claude never to invent any product feature names.",
    "ko": "세 가지 변경은 그대로 두고, 제품 기능 이름을 절대 지어내지 말라는 네 번째 변경을 지침에 추가하기"
   },
   {
    "t": "Change one of the three settings back at a time, and compare each new draft side by side with the drafts from before that change.",
    "ko": "세 가지 변경 중 한 번에 하나씩만 되돌리고, 새 초안을 그 변경 전 초안과 비교하기",
    "ok": true
   },
   {
    "t": "Keep all three settings exactly as they are, and compare each new draft side by side with the drafts from before last Friday.",
    "ko": "세 가지 설정은 그대로 두고, 새 초안마다 지난 금요일 이전 초안과 비교하기"
   },
   {
    "t": "Record each round's single change and its result, so the cause of the invented feature names can be traced to one setting.",
    "ko": "회차마다 바꾼 한 가지와 그 결과를 기록해 존재하지 않는 기능 이름이 생긴 원인을 설정 하나로 좁힐 수 있게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "세 가지를 한꺼번에 바꿔 무엇이 효과를 냈는지 알 수 없는 상태임. 한 회차에 조정 지점 하나만 바꾸고 이전 결과와 비교해야 원인이 보이고, 회차마다 바꾼 것과 결과를 기록해 두면 다음 판단에 남음.",
   "wrongs": [
    "<b>A:</b> 비교는 맞지만 <b>세 가지를 한꺼번에</b> 되돌림. 좋아진 부분까지 잃고, 여전히 무엇이 원인인지 알 수 없음.",
    "<b>B:</b> 원인을 찾지 않은 채 <b>변경을 하나 더</b> 얹음. 바꾼 것이 넷이 되어 원인 찾기가 더 어려워짐.",
    "<b>D:</b> 비교는 하지만 <b>세 가지를 그대로 둔 채</b> 비교함. 바꾼 것을 하나씩 떼어 보지 않으면 어느 변경이 원인인지 알 수 없음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "한 회차에 몇 가지를 바꿨는지, 그리고 비교 결과가 다음 회차에 어떻게 남는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "6.1",
  "lvl": "실전",
  "q": "The city housing office's leasing team wants Claude to make the final approve-or-deny decision on rental applications for city-owned apartments and email each applicant the result directly. The city's internal AI policy allows the plan, and the housing director, Olivia, likes how much time it would save. Before launch, the compliance lead reminds Olivia that housing is one of the areas where Anthropic's Usage Policy sets extra requirements. What is the MOST appropriate change before any use?",
  "ko": "시 주택과 임대팀이 시 소유 임대주택 신청의 최종 승인과 거절을 Claude가 정하고 결과를 신청자에게 바로 이메일로 보내게 하려 함. 시 내부 AI 정책은 이 계획을 허용하고, 주택과장 Olivia는 시간이 크게 줄어드는 점을 마음에 들어 함. 시작 전에 컴플라이언스 책임자는 주거가 Anthropic 사용 정책이 추가 요건을 두는 분야라고 Olivia에게 알려 줌. 사용 전에 가장 적절한 변경은 무엇인가?",
  "opts": [
   {
    "t": "Have a qualified leasing manager review a sample of decisions after they are sent, and tell applicants that AI is involved.",
    "ko": "자격 있는 임대 관리자가 발송된 결정 중 일부를 나중에 검토하고, 신청자에게 AI가 관여한다고 알리기"
   },
   {
    "t": "Have a qualified leasing manager review each decision before it is sent, and keep the use of AI private from applicants.",
    "ko": "자격 있는 임대 관리자가 결정마다 발송 전에 검토하고, AI 사용 사실은 신청자에게 알리지 않기"
   },
   {
    "t": "Have a qualified leasing manager review each decision before it is sent, and tell applicants that AI is involved.",
    "ko": "자격 있는 임대 관리자가 결정마다 발송 전에 검토하고, 신청자에게 AI가 관여한다고 알리기",
    "ok": true
   },
   {
    "t": "Keep the plan as approved, since the internal AI policy allows it and the city accepts responsibility for the results.",
    "ko": "내부 AI 정책이 허용하고 시가 결과에 책임을 지므로 승인된 계획대로 유지하기"
   }
  ],
  "explain": {
   "good": "주거처럼 개인에게 큰 영향을 주는 분야에서 Anthropic 사용 정책은 자격 있는 사람의 실질적 검토와 영향받는 사람에 대한 AI 사용 고지를 요구함. 정답은 두 요건을 모두 발송 전에 갖춤.",
   "wrongs": [
    "<b>A:</b> 검토 시점이 <b>발송 후</b>이고 범위가 <b>일부</b>임. 이미 거절 통지를 받은 신청자의 피해를 막지 못하고 실질적 검토도 아님.",
    "<b>B:</b> 검토는 맞지만 <b>AI 사용을 알리지 않음</b>. 영향받는 사람에게 고지하라는 요건을 빠뜨림.",
    "<b>D:</b> 조직 정책이 허용해도 Anthropic 사용 정책의 요건은 그대로 적용됨."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "주거 분야에서 사용 정책이 요구하는 두 가지가 각 보기에 모두 들어 있는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "6.1",
  "lvl": "기초",
  "q": "A paralegal on the firm's legal team, Victor, is assessing a \"Meeting Notes Cleaner\" Skill that a colleague found on a personal blog. The author's identity cannot be confirmed. Victor reads the bundle: the instructions only reformat notes into headings and action items, and it contains no other files. The task is tidying internal meeting notes. Based on the firm's three-part trust check of source, reach, and fit, what is the correct outcome for this Skill?",
  "ko": "법무팀의 패럴리걸 Victor가 동료가 개인 블로그에서 찾은 \"회의록 정리\" 스킬을 평가함. 작성자가 누구인지는 확인할 수 없음. 묶음을 읽어 보니 지침은 회의록을 제목과 할 일로 정리하는 내용뿐이고 다른 파일은 없음. 업무는 내부 회의록 정리임. 출처, 접근 범위, 적합성으로 보는 회사의 세 가지 신뢰 평가에 따르면 이 스킬의 올바른 결과는 무엇인가?",
  "opts": [
   {
    "t": "Enable it and keep his manager or security team informed, because its reach is narrow even though its source cannot be confirmed.",
    "ko": "출처는 확인되지 않았지만 접근 범위가 좁으므로 스킬을 켜고 관리자나 보안 담당에게 알려 두기"
   },
   {
    "t": "Escalate it to his manager or security team and keep it off, because its source cannot be confirmed.",
    "ko": "출처를 확인할 수 없으므로 끈 채로 두고 관리자나 보안 담당에게 상위 검토를 맡기기",
    "ok": true
   },
   {
    "t": "Escalate it to his manager or security team after using it for a week, because its source cannot be confirmed.",
    "ko": "출처를 확인할 수 없으므로 일주일 써 본 뒤 관리자나 보안 담당에게 상위 검토를 맡기기"
   },
   {
    "t": "Decline it permanently and report the colleague, because any Skill found on a blog is banned outright.",
    "ko": "블로그에서 찾은 스킬은 무조건 금지이므로 영구히 쓰지 않고 동료를 보고하기"
   }
  ],
  "explain": {
   "good": "신뢰 평가는 세 항목 중 하나라도 확인되지 않으면 상위 검토로 넘김. 접근 범위와 적합성은 통과했지만 출처를 확인할 수 없으므로 혼자 켜지 않고 관리자나 보안 담당에게 넘김.",
   "wrongs": [
    "<b>A:</b> 켠 다음에 <b>알리기만</b> 함. 혼자 켜는 선택은 세 항목을 모두 통과했을 때만 가능하고, 출처가 확인되지 않음.",
    "<b>C:</b> 검토 시점이 <b>일주일 사용 후</b>임. 켜는 순간 접근이 생기므로 써 보는 것은 검토가 아님.",
    "<b>D:</b> 블로그 출처를 일괄 금지하는 규칙은 없음. 신뢰 평가는 매번 같은 방식으로 하고, 출처 불명은 상위 검토 대상임."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "세 항목 중 통과한 것과 확인되지 않은 것을 나눠 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "6.1",
  "lvl": "실전",
  "q": "A legal operations manager at a software company, Ingrid, proposed having Claude review vendor contract renewals end to end and recommend whether to sign each one. The general counsel rejected the proposal because the final judgment on liability clauses must stay with a lawyer. Ingrid still sees value in using Claude for parts of the work and wants to revise the proposal instead of dropping it. What is the MOST appropriate revision?",
  "ko": "소프트웨어 회사의 법무 운영 관리자 Ingrid가 업체 계약 갱신 검토 전체를 Claude에게 맡기고 계약마다 서명 여부를 권고하게 하자고 제안함. 법무 총괄은 책임 조항에 대한 최종 판단은 변호사가 해야 한다며 제안을 거절함. Ingrid는 일부 업무에는 여전히 Claude가 쓸모 있다고 보고 제안을 버리지 않고 고치려 함. 가장 적절한 수정안은 무엇인가?",
  "opts": [
   {
    "t": "Split the workflow so Claude drafts a clause comparison table for counsel, and Claude decides liability on routine renewals.",
    "ko": "업무를 나눠 Claude가 법무팀용 조항 비교표를 만들고, 일반적인 갱신 건의 책임 조항 판단은 Claude가 하기"
   },
   {
    "t": "Split the workflow so Claude drafts a clause comparison table for the business owner, who signs without counsel review.",
    "ko": "업무를 나눠 Claude가 사업 담당자용 조항 비교표를 만들고, 담당자가 법무 검토 없이 서명하기"
   },
   {
    "t": "Drop Claude from the whole contract renewal process, since the general counsel has rejected the original proposal.",
    "ko": "법무 총괄이 원래 제안을 거절했으므로 계약 갱신 과정 전체에서 Claude를 빼기"
   },
   {
    "t": "Split the workflow so Claude drafts a clause comparison table for counsel, and counsel makes the final liability judgment.",
    "ko": "업무를 나눠 Claude가 법무팀용 조항 비교표를 만들고, 책임 조항의 최종 판단은 변호사가 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "위험 요소가 하나 있다고 업무 전체를 포기할 필요는 없음. 비교표 초안은 Claude가 맡고, 넘길 수 없는 책임인 최종 법률 판단은 변호사가 맡도록 단계를 나누면 됨.",
   "wrongs": [
    "<b>A:</b> 판단 범위에 <b>일반 갱신 건</b>을 Claude에게 넘김. 건이 단순해도 법률 판단의 책임은 넘어가지 않음.",
    "<b>B:</b> 판단하는 사람이 <b>법무 검토 없는 사업 담당자</b>임. 법무 총괄이 지킨 조건을 그대로 어김.",
    "<b>C:</b> 단계를 나누면 맡길 수 있는 부분이 남음. 업무 전체를 포기할 이유가 없음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "거절된 이유가 업무 전체인지, 업무 안의 한 단계인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "6.1",
  "lvl": "실전",
  "multi": 2,
  "q": "A teacher at a city-run high school, Mr. Okafor, is deciding which tasks to give Claude this term with only his usual light checking. He has the approved textbook, an anonymous class survey, and the gradebook. He plans heavier review, or his own work, for anything that is hard to reverse, affects a student's record, or depends on his personal care for a student. Which TWO tasks are suitable for light checking? (Select TWO.)",
  "ko": "시립 고등학교 교사 Okafor가 이번 학기에 평소의 가벼운 확인만 하고 Claude에게 맡길 업무를 고르는 중임. 승인된 교과서, 익명 학급 설문, 성적부가 있음. 되돌리기 어렵거나 학생 기록에 영향을 주거나 학생에 대한 개인적인 배려가 필요한 일은 더 깊이 검토하거나 직접 하려 함. 가벼운 확인만으로 맡기기에 적합한 업무 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Drafting practice quiz questions from the approved textbook chapter for his own review",
    "ko": "승인된 교과서 단원으로 연습 퀴즈 문항 초안을 만들어 본인이 확인하기",
    "ok": true
   },
   {
    "t": "Drafting final report card comments from the gradebook for release without his own review",
    "ko": "성적부로 최종 성적표 의견을 작성해 본인 확인 없이 내보내기"
   },
   {
    "t": "Summarizing the anonymous class survey results for his own lesson planning",
    "ko": "익명 학급 설문 결과를 요약해 본인의 수업 계획에 쓰기",
    "ok": true
   },
   {
    "t": "Drafting a condolence note to a grieving student from the approved template for his own signature",
    "ko": "승인된 양식으로 가족을 잃은 학생에게 보낼 위로 편지를 작성해 본인 서명만 하기"
   },
   {
    "t": "Deciding which students move to the remedial track from the gradebook data",
    "ko": "성적부 데이터로 어떤 학생이 보충 과정으로 갈지 결정하기"
   }
  ],
  "explain": {
   "good": "연습 퀴즈 초안과 익명 설문 요약은 교사 본인이 쓰는 내부 자료이고 언제든 고칠 수 있음. 학생 기록에도 영향을 주지 않아 네 기준이 모두 낮음.",
   "wrongs": [
    "<b>B:</b> 결과물이 <b>확인 없이 나가는 최종 성적표 의견</b>임. 학생 기록에 남고 되돌리기 어려움.",
    "<b>D:</b> 승인된 양식을 써도 위로 편지는 교사의 개인적인 배려 자체가 업무의 가치라 교사가 직접 써야 함.",
    "<b>E:</b> 학생의 교육 기회를 정하는 결정임. 책임은 교사에게 있고 Claude에게 넘길 수 없음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "결과물이 교사 본인만 쓰는 자료인지, 학생에게 바로 영향을 주는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s1",
  "ts": "6.2",
  "lvl": "기초",
  "q": "A support team manager at an online retailer, Layla, wants Claude to analyze 1,200 complaint chats to find the most common complaint types. The chat export includes customers' names, email addresses, and phone numbers, and the analysis does not need any of them. Layla plans to upload the export to a Project that only the four support leads can access, which she believes keeps the data protected. What should Layla do FIRST?",
  "ko": "온라인 쇼핑몰의 고객지원팀 관리자 Layla가 불만 채팅 1,200건을 Claude로 분석해 가장 흔한 불만 유형을 찾으려 함. 채팅 내보내기 파일에는 고객 이름, 이메일 주소, 전화번호가 들어 있고 분석에는 어느 것도 필요 없음. Layla는 지원 리더 네 명만 접근할 수 있는 프로젝트에 파일을 올리면 데이터가 보호된다고 생각함. Layla가 가장 먼저 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Upload the export to the support-only Project as is, since only four support leads will see the names, emails, and phones.",
    "ko": "지원 리더 네 명만 이름, 이메일, 전화번호를 보게 되니 지원팀 전용 프로젝트에 파일을 그대로 올리기"
   },
   {
    "t": "Upload the export to the support-only Project, then ask Claude to replace the names, emails, and phone numbers.",
    "ko": "지원팀 전용 프로젝트에 파일을 올린 뒤, Claude에게 이름, 이메일, 전화번호를 바꾸게 하기"
   },
   {
    "t": "Remove or replace the names, emails, and phone numbers in the export, then upload it to the support-only Project.",
    "ko": "파일에서 이름, 이메일, 전화번호를 지우거나 대체한 뒤 지원팀 전용 프로젝트에 올리기",
    "ok": true
   },
   {
    "t": "Upload the export to an incognito chat instead, since the customer details will then stay out of Memory.",
    "ko": "고객 정보가 메모리에 남지 않도록 프로젝트 대신 시크릿 채팅에 파일을 올리기"
   }
  ],
  "explain": {
   "good": "전용 프로젝트는 결과를 볼 사람만 줄이고, 식별 정보를 올린다는 사실은 바꾸지 못함. 분석에 고객 정보가 필요 없으므로 올리기 전에 지우거나 대체하는 것이 먼저임.",
   "wrongs": [
    "<b>A:</b> 보호 수단이 <b>보는 사람 제한</b>뿐임. 필요 없는 식별 정보가 그대로 올라감.",
    "<b>B:</b> 대체 시점이 <b>업로드 후</b>임. 바꾸기 전에 원본이 이미 공유됨.",
    "<b>D:</b> 시크릿 채팅은 기록과 메모리만 제어함. 식별 정보가 공유되는 것은 그대로임."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "누가 보느냐와 무엇을 올리느냐를 구분해 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s4",
  "ts": "6.2",
  "lvl": "기초",
  "q": "An operations analyst for the city's recreation centers, Raj, wants Claude to find visit trends across locations. Each row of his file shows a member ID, home location, and weekly visit counts, plus a column of health conditions that members reported at signup. A colleague says the file is mostly numbers for an internal analysis, so it can be handled as low-sensitivity data. The trend analysis uses neither the health column nor the member IDs. What is the MOST appropriate approach?",
  "ko": "시 체육센터의 운영 분석가 Raj가 지점별 방문 추세를 Claude로 찾으려 함. 파일의 각 행에는 회원 번호, 주 이용 지점, 주별 방문 횟수와 함께 회원이 가입할 때 적은 건강 상태 열이 있음. 동료는 대부분 숫자이고 내부 분석용이니 민감도가 낮은 데이터로 다뤄도 된다고 말함. 추세 분석에는 건강 상태 열과 회원 번호가 모두 필요 없음. 가장 적절한 방식은 무엇인가?",
  "opts": [
   {
    "t": "Treat the file by its most sensitive column, and ask Claude to ignore the health conditions while it analyzes visits.",
    "ko": "가장 민감한 열을 기준으로 파일을 다루고, 방문을 분석하는 동안 건강 상태는 무시하라고 Claude에게 요청하기"
   },
   {
    "t": "Treat the file by its most common columns, and upload it as is because the analysis is for internal use only.",
    "ko": "가장 많은 열을 기준으로 파일을 다루고, 내부 분석용이므로 그대로 올리기"
   },
   {
    "t": "Treat the file by its most sensitive column, and upload it as is in an incognito chat so it stays out of Memory.",
    "ko": "가장 민감한 열을 기준으로 파일을 다루고, 메모리에 남지 않도록 시크릿 채팅에서 그대로 올리기"
   },
   {
    "t": "Treat the file by its most sensitive column, and remove the health conditions and member IDs before uploading it.",
    "ko": "가장 민감한 열을 기준으로 파일을 다루고, 올리기 전에 건강 상태와 회원 번호를 지우기",
    "ok": true
   }
  ],
  "explain": {
   "good": "한 파일에 여러 등급의 정보가 섞이면 가장 민감한 정보를 기준으로 다룸. 건강 정보는 규제 대상이지만 이 분석에는 필요 없으므로, 회원 번호와 함께 올리기 전에 지우면 정책을 지키면서 분석할 수 있음.",
   "wrongs": [
    "<b>A:</b> 처리 방법이 <b>Claude에게 무시하라는 지시</b>임. 지시는 건강 정보가 전송되는 것을 막지 못함.",
    "<b>B:</b> 등급 기준이 <b>가장 많은 열</b>이고, 근거가 내부용이라는 목적임. 목적은 등급을 낮추지 않음.",
    "<b>C:</b> 시크릿 채팅은 기록만 제어함. 필요 없는 건강 정보를 올린다는 사실은 바뀌지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "파일의 등급을 정하는 기준과, 분석에 실제로 필요한 열을 함께 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "6.2",
  "lvl": "실전",
  "q": "A marketing operations specialist, Ivan, wants Claude to identify which conference sessions drew the most interest, using last month's attendee export. The export includes attendee names and email addresses, which the analysis does not need. Ivan has set up a Project and dragged the file into the upload box, but he has not sent it yet. A teammate suggests sending it now and asking Claude to drop the name and email columns before it starts. What should Ivan do next?",
  "ko": "마케팅 운영 담당자 Ivan이 지난달 참가자 내보내기 파일로 어떤 세션에 관심이 가장 많았는지 Claude로 찾으려 함. 파일에는 참가자 이름과 이메일 주소가 있고, 분석에는 필요 없음. Ivan은 프로젝트를 만들고 파일을 업로드 칸에 끌어다 놓았지만 아직 보내지 않음. 팀원은 지금 보내고 Claude에게 분석 시작 전에 이름과 이메일 열을 빼 달라고 하면 된다고 제안함. Ivan은 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Send the file as attached, and ask Claude to delete the name and email columns before it starts the analysis.",
    "ko": "첨부된 파일을 그대로 보내고, 분석을 시작하기 전에 이름과 이메일 열을 지우라고 Claude에게 요청하기"
   },
   {
    "t": "Take the file out of the upload box, delete the name and email columns himself, and then upload the edited file.",
    "ko": "업로드 칸에서 파일을 빼고, 이름과 이메일 열을 직접 지운 뒤 고친 파일을 올리기",
    "ok": true
   },
   {
    "t": "Send the file as attached, and delete the name and email columns from the results before sharing them.",
    "ko": "첨부된 파일을 그대로 보내고, 결과를 공유하기 전에 결과에서 이름과 이메일 열을 지우기"
   },
   {
    "t": "Take the file out of the upload box, and upload it to an incognito chat with the name and email columns kept.",
    "ko": "업로드 칸에서 파일을 빼고, 이름과 이메일 열은 그대로 둔 채 시크릿 채팅에 올리기"
   }
  ],
  "explain": {
   "good": "아직 보내지 않았으므로 지금이 식별 정보를 지울 수 있는 마지막 시점임. 분석에 필요 없는 이름과 이메일은 Ivan이 직접 지운 파일로 올려야 공유되지 않음.",
   "wrongs": [
    "<b>A:</b> 지우는 주체가 <b>Claude</b>이고 시점이 <b>보낸 후</b>임. 요청하기 전에 원본이 이미 공유됨.",
    "<b>C:</b> 지우는 시점이 <b>결과 공유 직전</b>임. 원본의 식별 정보는 이미 Claude에게 전송됨.",
    "<b>D:</b> 시크릿 채팅은 기록과 메모리만 제어함. 필요 없는 식별 정보를 그대로 올림."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "파일을 아직 보내지 않았다는 점이 무엇을 가능하게 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "6.2",
  "lvl": "실전",
  "multi": 2,
  "q": "A consultant, Beatriz, advises two competing retail clients. Her firm's policy allows confidential client data in its claude.ai workspace, but nothing from one client may surface in work for the other. She also needs code-executed analysis of each client's sales files. A colleague suggests doing all client work in incognito chats so nothing carries over between conversations. Which TWO actions BEST meet the policy and her needs? (Select TWO.)",
  "ko": "컨설턴트 Beatriz는 서로 경쟁하는 소매 고객사 두 곳을 맡고 있음. 회사 정책은 claude.ai 워크스페이스에서 기밀 고객 데이터를 쓰도록 허용하지만, 한 고객의 내용이 다른 고객 작업에 나타나서는 안 됨. 각 고객사의 판매 파일을 코드 실행으로 분석하는 작업도 필요함. 동료는 대화 사이에 아무것도 남지 않도록 모든 고객 작업을 시크릿 채팅에서 하자고 제안함. 정책과 업무 요구를 가장 잘 충족하는 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Create a separate Project for each client, and turn off \"use account memory\" in each Project's memory settings.",
    "ko": "고객사마다 별도 프로젝트를 만들고, 각 프로젝트의 메모리 설정에서 \"계정 메모리 사용\"을 끄기",
    "ok": true
   },
   {
    "t": "Create one shared Project for both clients, and keep each client's work in separate chats within that Project.",
    "ko": "두 고객사가 함께 쓰는 프로젝트 하나를 만들고, 그 안에서 고객사별로 대화를 나누기"
   },
   {
    "t": "Run each client's code-executed analysis inside that client's Project, since incognito chats do not offer code execution.",
    "ko": "시크릿 채팅에서는 코드 실행을 쓸 수 없으므로 각 고객사의 코드 실행 분석을 그 고객사 프로젝트 안에서 하기",
    "ok": true
   },
   {
    "t": "Run all client work in incognito chats, including the code-executed analysis of each client's sales files.",
    "ko": "각 고객사 판매 파일의 코드 실행 분석까지 포함해 모든 고객 작업을 시크릿 채팅에서 하기"
   },
   {
    "t": "Create a separate Project for each client, and tell Claude in each Project's instructions never to mention the other client.",
    "ko": "고객사마다 별도 프로젝트를 만들고, 각 프로젝트 지침에 다른 고객사를 절대 언급하지 말라고 적기"
   }
  ],
  "explain": {
   "good": "고객사 사이에 내용이 섞이면 안 될 때는 고객별 프로젝트를 만들고 계정 메모리 사용을 끄는 구조적 분리가 확실함. 새 Claude 환경의 시크릿 채팅에서는 코드 실행을 쓸 수 없으므로 분석도 분리된 프로젝트에서 함.",
   "wrongs": [
    "<b>B:</b> 프로젝트가 <b>하나</b>라 같은 프로젝트 메모리가 두 고객사 작업에 함께 쓰임. 대화를 나눠도 분리되지 않음.",
    "<b>D:</b> 시크릿 채팅에서는 <b>코드 실행</b>을 쓸 수 없어 분석 요구를 채우지 못함.",
    "<b>E:</b> 분리 수단이 <b>지침 한 줄</b>임. 계정 메모리가 켜져 있으면 프로젝트 밖 기억이 함께 쓰이고, 지시는 구조적 분리를 대신하지 못함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "고객사 사이의 분리와 코드 실행이라는 두 요구를 함께 채우는 설정을 찾을 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "6.3",
  "lvl": "기초",
  "q": "The firm's AI policy includes an approved Skills list and says only listed Skills may be enabled. During a monthly check, studio lead Haruto finds that several designers enabled unlisted Skills. The designers say they never knew the list existed. It sits in a policy folder that no onboarding material or Project instructions mention. Which diagnosis and fix BEST fit this finding?",
  "ko": "회사의 AI 정책에는 승인된 스킬 목록이 있고, 목록에 있는 스킬만 켤 수 있다고 정함. 월간 점검에서 스튜디오 리더 Haruto는 디자이너 여러 명이 목록에 없는 스킬을 켠 사실을 발견함. 디자이너들은 목록이 있는 줄 몰랐다고 말함. 목록은 신규 입사자 자료나 프로젝트 지침 어디에도 언급되지 않은 정책 폴더 안에 있음. 이 발견에 가장 잘 맞는 진단과 조치는 무엇인가?",
  "opts": [
   {
    "t": "A policy gap: ask governance to write a new Skills clause and add it to Project instructions, blocking all Skills until then.",
    "ko": "정책 공백임. 거버넌스 담당에게 스킬 조항을 새로 만들어 프로젝트 지침에 넣어 달라고 하고, 그때까지 모든 스킬을 막기"
   },
   {
    "t": "A training gap: brief the designers on the policy document, and have each of them sign it again before the next check.",
    "ko": "교육 공백임. 디자이너에게 정책 문서를 안내하고, 다음 점검 전까지 각자 다시 서명받기"
   },
   {
    "t": "A training gap: brief the designers on the approved list, and add it to Project instructions and the pre-task checklist.",
    "ko": "교육 공백임. 디자이너에게 승인 목록을 안내하고, 목록을 프로젝트 지침과 업무 전 점검표에 넣기",
    "ok": true
   },
   {
    "t": "A policy gap: brief the designers on the approved list, and ask governance to rewrite the Skills clause from scratch.",
    "ko": "정책 공백임. 디자이너에게 승인 목록을 안내하고, 거버넌스 담당에게 스킬 조항을 처음부터 다시 써 달라고 요청하기"
   }
  ],
  "explain": {
   "good": "조항과 목록은 이미 있는데 사람들이 몰라서 생긴 이탈이므로 교육 공백임. 안내하고, 목록을 사람들이 실제로 보는 프로젝트 지침과 점검표에 넣어 기본 동선으로 만들어야 함.",
   "wrongs": [
    "<b>A:</b> 진단이 <b>정책 공백</b>임. 조항은 이미 있으므로 새 조항이 필요 없고, 모든 스킬을 막는 것도 원인을 고치지 않음.",
    "<b>B:</b> 진단은 맞지만 조치가 <b>문서 재배포와 서명</b>임. 목록을 찾기 어려운 원인이 그대로 남음.",
    "<b>D:</b> 진단이 <b>정책 공백</b>임. 조항에 문제가 없는데 다시 쓰게 하는 것은 원인과 맞지 않음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "정책에 조항이 있는지, 사람들이 그 조항을 알 수 있었는지 나눠 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "6.3",
  "lvl": "실전",
  "q": "A customer success team wants to connect Claude to the team's shared calendar so it can draft weekly meeting summaries. Team lead Amara checks the AI policy: it lists which data types may be uploaded as files, but it says nothing about connectors that read live data. She emailed the governance team a week ago and has no answer yet. A teammate argues that the file upload clause clearly covers calendar data, so the team can connect now. What should Amara do next?",
  "ko": "고객 성공팀이 주간 회의 요약 초안을 쓰도록 Claude를 팀 공유 캘린더에 연결하려 함. 팀장 Amara가 AI 정책을 확인해 보니, 파일로 올릴 수 있는 데이터 종류는 정해져 있지만 실시간 데이터를 읽는 커넥터에 대해서는 아무 말이 없음. 일주일 전에 거버넌스 담당에게 이메일을 보냈지만 아직 답이 없음. 팀원은 파일 업로드 조항이 캘린더 데이터도 당연히 포함하니 지금 연결해도 된다고 주장함. Amara는 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Keep the calendar disconnected until governance answers, and upload only meeting notes the existing upload clause allows.",
    "ko": "거버넌스 담당이 답할 때까지 캘린더를 연결하지 않고, 기존 업로드 조항이 허용하는 회의록만 올리기",
    "ok": true
   },
   {
    "t": "Connect the calendar until governance answers, since the existing upload clause can be read to cover calendar data.",
    "ko": "기존 업로드 조항을 캘린더 데이터까지 포함한다고 읽을 수 있으니, 거버넌스 담당이 답할 때까지 캘린더를 연결해 두기"
   },
   {
    "t": "Keep the calendar disconnected until governance answers, and stop all Claude use by the team in the meantime.",
    "ko": "거버넌스 담당이 답할 때까지 캘린더를 연결하지 않고, 그동안 팀의 Claude 사용을 모두 멈추기"
   },
   {
    "t": "Connect the calendar now, since governance has not objected within a week and the teammate's reading of the clause seems reasonable.",
    "ko": "거버넌스 담당이 일주일 동안 반대하지 않았고 팀원의 해석도 그럴듯하니 지금 캘린더를 연결하기"
   }
  ],
  "explain": {
   "good": "커넥터를 다루는 조항이 없는 정책 공백임. 비슷한 조항을 넓게 해석해 진행하지 않고, 답이 올 때까지 보수적인 임시 조치를 함. 기존 조항이 허용하는 범위의 업무는 계속할 수 있음.",
   "wrongs": [
    "<b>B:</b> 답을 기다리는 동안 <b>비슷한 조항을 넓게 해석</b>해 연결함. 근거 없는 판단으로 데이터가 나감.",
    "<b>C:</b> 임시 조치가 <b>팀 전체 사용 중단</b>임. 기존 조항으로 허용된 업무까지 멈출 필요는 없음.",
    "<b>D:</b> 답이 없는 것은 승인이 아님. 조항이 없는 상황을 동료의 해석으로 채움."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "정책이 이 상황을 다루는지, 답이 올 때까지 할 수 있는 일이 무엇인지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s3",
  "ts": "6.3",
  "lvl": "실전",
  "q": "A department head in the engineering practice, Leon, has Claude draft annual review summaries for 12 team members from his own notes. Comparing two drafts, he sees that a woman who pushed hard for her design in meetings is described as \"abrasive,\" while a man with nearly identical notes is described as \"decisive.\" The summaries will feed into bonus decisions next month. What is the MOST appropriate action?",
  "ko": "엔지니어링 부문의 부서장 Leon이 자신의 메모를 바탕으로 팀원 12명의 연간 평가 요약 초안을 Claude로 작성함. 두 초안을 비교하니, 회의에서 자기 설계안을 강하게 밀어붙인 여성은 \"거칠다\"로, 메모가 거의 같은 남성은 \"결단력 있다\"로 묘사되어 있음. 요약은 다음 달 성과급 결정에 쓰임. 가장 적절한 조치는 무엇인가?",
  "opts": [
   {
    "t": "Apply one wording standard to all 12 summaries, and compare them side by side against his notes before finalizing.",
    "ko": "12개 요약 모두에 같은 표현 기준을 적용하고, 확정 전에 자신의 메모와 비교하기",
    "ok": true
   },
   {
    "t": "Replace \"abrasive\" in that one summary, and finalize the other eleven summaries as Claude drafted them.",
    "ko": "그 요약 하나에서 \"거칠다\"만 바꾸고, 나머지 11개 요약은 Claude 초안대로 확정하기"
   },
   {
    "t": "Ask Claude to apply one wording standard to all 12 summaries and confirm each one is now fair before finalizing.",
    "ko": "Claude에게 12개 요약 모두에 같은 표현 기준을 적용하게 하고, 확정 전에 각 요약이 공정한지 확인받기"
   },
   {
    "t": "Apply one wording standard to all 12 summaries after the bonus decisions, and compare them against his notes in the ethics review.",
    "ko": "성과급 결정이 끝난 뒤 12개 요약 모두에 같은 표현 기준을 적용하고, 윤리 검토 때 메모와 비교하기"
   }
  ],
  "explain": {
   "good": "같은 행동을 사람마다 다른 표현으로 쓴 것은 단어 하나보다 기준의 문제임. 모든 요약에 같은 표현 규칙을 적용하고, 성과급에 쓰이기 전에 메모와 직접 대조해야 함.",
   "wrongs": [
    "<b>B:</b> 고치는 범위가 <b>요약 하나</b>임. 나머지 요약에도 같은 기준이 적용됐는지 확인하지 않음.",
    "<b>C:</b> 공정성을 확인하는 주체가 <b>Claude</b>임. 같은 모델의 자기 평가는 공정성의 근거가 아님.",
    "<b>D:</b> 적용 시점이 <b>성과급 결정 후</b>임. 결과가 쓰인 뒤에는 불이익을 되돌리기 어려움."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "문제가 단어 하나인지 기준인지, 그리고 언제까지 고쳐야 하는지 볼 것."
 },
 {
  "set": 1,
  "sc": "m1s2",
  "ts": "6.3",
  "lvl": "실전",
  "q": "A support operations lead, Gabriel, piloted Claude for a month to assign priority levels to incoming support tickets. No customer complained during the pilot, and agents say the queue moves faster. Before the full rollout, Gabriel's director wants to declare the system fair. Tickets arrive in several languages and come from both urban and rural areas. What should Gabriel do next?",
  "ko": "고객지원 운영 리더 Gabriel이 접수되는 문의에 Claude가 우선순위를 매기는 방식을 한 달간 시범 운영함. 시범 기간 동안 불만을 제기한 고객은 없었고, 상담원들은 처리 속도가 빨라졌다고 말함. 전면 도입 전에 이사는 이 시스템이 공정하다고 선언하고 싶어 함. 문의는 여러 언어로 들어오고, 도시와 농촌 지역에서 모두 옴. Gabriel은 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Compare priority levels across customer groups such as language and region, but only after the full rollout is complete.",
    "ko": "언어와 지역 같은 고객 집단별로 우선순위를 비교하되, 전면 도입이 끝난 뒤에 하기"
   },
   {
    "t": "Compare priority levels across customer groups such as language and region, and have a person review the results.",
    "ko": "언어와 지역 같은 고객 집단별로 우선순위를 비교하고, 그 결과를 사람이 검토하기",
    "ok": true
   },
   {
    "t": "Ask Claude to compare priority levels across groups such as language and region and report whether it is fair.",
    "ko": "언어와 지역 같은 집단별로 우선순위를 비교해 공정한지 보고하라고 Claude에게 요청하기"
   },
   {
    "t": "Declare the system fair, since a month of tickets passed without a single complaint from any customer group.",
    "ko": "한 달 동안 어느 고객 집단에서도 불만이 없었으므로 시스템이 공정하다고 선언하기"
   }
  ],
  "explain": {
   "good": "불리해진 사람은 그 사실을 모를 수 있어서 불만이 없다는 것은 공정성의 근거가 아님. 전면 도입 전에 집단별 결과를 사람이 직접 비교해야 함.",
   "wrongs": [
    "<b>A:</b> 비교 시점이 <b>전면 도입 후</b>임. 그사이 특정 집단이 계속 불리한 처리를 받을 수 있음.",
    "<b>C:</b> 비교하고 판정하는 주체가 <b>Claude</b>임. 같은 모델의 자기 평가는 공정성의 근거가 아님.",
    "<b>D:</b> 불만이 없다는 것을 공정하다는 근거로 씀. 낮은 우선순위를 받은 고객은 그 사실을 모를 수 있음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "불만이 없다는 사실이 무엇을 보여 주고 무엇을 보여 주지 못하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "6.1",
  "lvl": "기초",
  "q": "A support team wants Claude to draft replies to customers who dispute their bills. Each reply explains charges and billing terms, and agents send it from the company's account after adjusting the tone. Team lead Fatima must record a classification for this use and name the one criterion that, if it changed, would change the classification. Which record is correct?",
  "ko": "고객지원팀이 요금에 이의를 제기한 고객에게 보낼 답변 초안을 Claude로 쓰려 함. 답변은 요금 내역과 청구 조건을 설명하고, 상담원이 어조를 다듬은 뒤 회사 계정으로 보냄. 팀장 Fatima는 이 사용 사례의 분류와, 값이 바뀌면 분류도 바뀌는 결정 기준 하나를 기록해야 함. 올바른 기록은 무엇인가?",
  "opts": [
   {
    "t": "Appropriate with safeguards; the deciding criterion is need for empathy, since disputing customers are often upset.",
    "ko": "안전장치 조건부 적절. 결정 기준은 공감 필요이며, 이의를 제기한 고객은 대개 화가 나 있기 때문임"
   },
   {
    "t": "Appropriate with safeguards; the deciding criterion is accountability, since the company answers for what agents tell customers.",
    "ko": "안전장치 조건부 적절. 결정 기준은 책임 소재이며, 상담원이 고객에게 한 설명은 회사가 책임지기 때문임",
    "ok": true
   },
   {
    "t": "Inappropriate; the deciding criterion is reversibility, since the company cannot recall a reply once agents send it to customers.",
    "ko": "부적절. 결정 기준은 되돌릴 수 있는지이며, 상담원이 보낸 답변은 회사가 회수할 수 없기 때문임"
   },
   {
    "t": "Appropriate; the deciding criterion is consequence of error, since the company can correct a wrong reply with a follow-up email.",
    "ko": "적절. 결정 기준은 오류의 결과이며, 틀린 답변은 회사가 후속 이메일로 바로잡을 수 있기 때문임"
   }
  ],
  "explain": {
   "good": "금액과 약관 설명이 틀리면 회사가 그 설명을 책임지므로 책임 소재가 결정 기준임. 담당 상담원이 계정 기록과 대조하고 발송 전에 승인하는 안전장치를 두면 쓸 수 있음.",
   "wrongs": [
    "<b>A:</b> 분류는 같지만 결정 기준이 <b>공감 필요</b>임. 어조 조정은 필요하지만 관계 자체가 이 업무의 가치는 아님.",
    "<b>C:</b> 결정 기준을 <b>되돌릴 수 있는지</b>로 잡음. 발송 전 검토로 이 문제를 관리할 수 있는데 기준 하나만 보고 부적절로 결론 냄.",
    "<b>D:</b> 후속 이메일은 사후 수습임. 회사가 고객에게 한 설명에 책임진다는 점이 빠져 안전장치 없이 적절로 분류함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "답변 내용이 틀렸을 때 누가 그 설명에 답해야 하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "6.1",
  "lvl": "실전",
  "q": "A finance analyst, Noor, wants to use an \"Expense Report Formatter\" Skill published on a well-known accounting software vendor's website. She downloads the bundle and reads the instructions, which cover only formatting expense tables. The bundle also contains two script files she has not opened, and her chats often include connected finance folders. A teammate says the vendor is reputable, so she can just enable it. What should Noor do next?",
  "ko": "재무 분석가 Noor가 잘 알려진 회계 소프트웨어 업체의 웹사이트에 올라온 \"경비 보고서 서식\" 스킬을 쓰려 함. 묶음을 내려받아 지침을 읽어 보니 경비 표의 서식을 정리하는 내용뿐임. 그런데 묶음에는 아직 열어 보지 않은 스크립트 파일 두 개가 있고, Noor의 대화에는 연결된 재무 폴더가 자주 들어감. 팀원은 업체가 믿을 만하니 그냥 켜면 된다고 말함. Noor는 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Open and check the two script files before enabling the Skill, and escalate it if what they do is unclear.",
    "ko": "스킬을 켜기 전에 스크립트 파일 두 개를 열어 확인하고, 무엇을 하는지 불분명하면 상위 검토로 넘기기",
    "ok": true
   },
   {
    "t": "Enable the Skill, and check the two script files after its first run, escalating it if what they do is unclear.",
    "ko": "스킬을 켜고, 처음 실행한 뒤 스크립트 파일 두 개를 확인해 무엇을 하는지 불분명하면 상위 검토로 넘기기"
   },
   {
    "t": "Enable the Skill, since the vendor is reputable and its instructions are limited to formatting expense tables.",
    "ko": "업체가 믿을 만하고 지침도 경비 표 서식으로 한정되어 있으니 스킬을 켜기"
   },
   {
    "t": "Enable the Skill, and ask Claude to check the two script files and escalate it if what they do is unclear.",
    "ko": "스킬을 켜고, Claude에게 스크립트 파일 두 개를 확인해 무엇을 하는지 불분명하면 상위 검토로 넘기게 하기"
   }
  ],
  "explain": {
   "good": "스킬은 실행되는 대화의 접근 범위를 그대로 갖고, 코드 실행으로 실제 동작을 할 수 있음. 지침만 보고 끝내지 않고 포함 파일까지 켜기 전에 점검해야 하며, 확인되지 않는 부분이 있으면 상위 검토로 넘김.",
   "wrongs": [
    "<b>B:</b> 확인 시점이 <b>처음 실행한 뒤</b>임. 켜는 순간 재무 폴더에 대한 접근이 생김.",
    "<b>C:</b> 업체의 평판과 지침만 근거로 삼음. 포함 파일이 하는 일은 확인되지 않음.",
    "<b>D:</b> 점검하는 주체가 <b>Claude</b>이고 시점이 <b>켠 뒤</b>임. 확인되지 않은 파일이 이미 대화의 접근 범위를 가짐."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "묶음에서 아직 확인하지 않은 부분이 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "6.1",
  "lvl": "실전",
  "multi": 2,
  "q": "The institute's grant program team, which runs a small-business grant for a city, will use Claude to summarize applications so reviewers can build a shortlist. The team classifies the use as \"appropriate with safeguards.\" Program director Samuel must now write down the review gate before the first funding round opens, and the auditor wants it to name who checks, what they check, and when. Which TWO statements belong in a properly defined review gate? (Select TWO.)",
  "ko": "시의 소상공인 지원금 사업을 맡아 운영하는 지원금 사업팀이 신청서를 Claude로 요약해 심사위원이 후보 목록을 만들 수 있게 하려 함. 이 팀은 이 사용 사례를 \"안전장치 조건부 적절\"로 분류함. 사업 책임자 Samuel은 첫 지원 회차가 열리기 전에 검토 관문을 적어야 하고, 감사 담당자는 누가, 무엇을, 언제 확인하는지가 드러나기를 원함. 제대로 정의된 검토 관문에 들어갈 문장 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Whichever reviewer has time that week checks each summary against the original application before the shortlist is set.",
    "ko": "그 주에 시간이 되는 심사위원이 후보 목록을 정하기 전에 요약마다 원래 신청서와 대조함"
   },
   {
    "t": "The fund manager, who owns the final selection, checks each summary against the original application before the shortlist is set.",
    "ko": "최종 선정 책임자인 기금 관리자가 후보 목록을 정하기 전에 요약마다 원래 신청서와 대조함",
    "ok": true
   },
   {
    "t": "The fund manager checks each summary against the original application after shortlisted applicants have been notified.",
    "ko": "기금 관리자가 후보에 오른 신청자에게 통보한 뒤 요약마다 원래 신청서와 대조함"
   },
   {
    "t": "Claude rates its confidence in each summary, and the fund manager then checks only the low-confidence summaries before the final shortlist is set.",
    "ko": "Claude가 요약마다 확신도를 매기고, 기금 관리자는 후보 목록을 정하기 전에 확신도가 낮은 요약만 확인함"
   },
   {
    "t": "The fund manager checks that applicants from certain neighborhoods or business types are not filtered out unfairly before the shortlist is set.",
    "ko": "기금 관리자가 후보 목록을 정하기 전에 특정 지역이나 업종의 신청자가 불공정하게 걸러지지 않았는지 확인함",
    "ok": true
   }
  ],
  "explain": {
   "good": "검토 관문에는 결과에 책임 있는 사람, 잡아야 할 구체적 위험, 사용 전 시점이 모두 들어가야 함. 정답 두 문장은 선정 책임자가 후보 목록 확정 전에 사실 일치와 공정성을 각각 확인하도록 정함.",
   "wrongs": [
    "<b>A:</b> 확인하는 사람이 <b>시간이 되는 심사위원</b>임. 결과에 책임 있는 역할이 아님.",
    "<b>C:</b> 확인 시점이 <b>통보 후</b>임. 내보낸 뒤의 확인은 피해를 막지 못함.",
    "<b>D:</b> 확인 범위를 <b>Claude의 확신도</b>로 정함. Claude의 자기 평가는 정확성의 근거가 아님."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "각 문장에서 누가, 무엇을, 언제가 모두 맞게 정해졌는지 하나씩 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "6.1",
  "lvl": "기초",
  "q": "The operations manager of one of the network's clinics suggests that Claude review lab results and message each patient directly about whether they need a follow-up visit, with no clinician involved. The clinic's AI policy approves Claude for patient communication through its enterprise workspace. The goal is to shorten the time patients wait for news about their results. How should this proposal be handled?",
  "ko": "네트워크 소속 의원의 운영 관리자가 Claude가 검사 결과를 보고 재방문이 필요한지 환자마다 직접 메시지를 보내게 하자고 제안함. 의료진은 관여하지 않음. 의원의 AI 정책은 기업 워크스페이스를 통한 환자 커뮤니케이션에 Claude를 쓰도록 승인함. 목표는 환자가 결과 소식을 기다리는 시간을 줄이는 것임. 이 제안을 어떻게 처리해야 하는가?",
  "opts": [
   {
    "t": "Accept it as proposed for normal results only, since those messages carry little risk and can be corrected later.",
    "ko": "정상 결과에 한해 제안대로 받아들이기. 위험이 작고 나중에 바로잡을 수 있기 때문임"
   },
   {
    "t": "Reject it as proposed, since the follow-up decision stays with a clinician, and let Claude draft messages the clinician reviews.",
    "ko": "제안대로는 거절하기. 재방문 판단은 의료진의 몫이므로, Claude는 의료진이 검토할 메시지 초안만 쓰게 하기",
    "ok": true
   },
   {
    "t": "Accept it with safeguards, since the clinician reviews a sample of the messages Claude sends after they reach patients.",
    "ko": "Claude가 보낸 메시지 일부를 환자에게 전달된 뒤 의료진이 검토하므로 안전장치를 두고 받아들이기"
   },
   {
    "t": "Reject it as proposed, since the follow-up decision stays with a clinician, and remove Claude from all patient messages at the clinic.",
    "ko": "제안대로는 거절하기. 재방문 판단은 의료진의 몫이므로, 의원의 모든 환자 메시지에서 Claude를 빼기"
   }
  ],
  "explain": {
   "good": "재방문 필요 여부는 최종 의료 판정이라 자격 있는 의료진의 책임이며 Claude에게 넘어가지 않음. 단계를 나누면 의료진이 검토할 메시지 초안은 맡길 수 있어 기다리는 시간을 줄이는 목표도 지킴.",
   "wrongs": [
    "<b>A:</b> 범위를 <b>정상 결과</b>로 좁혀도 정상인지 판단하는 것 자체가 의료 판정임. 나중에 바로잡는 것은 검토가 아님.",
    "<b>C:</b> 검토 시점이 <b>전달 후</b>이고 범위가 <b>일부</b>임. 잘못된 안내를 받은 환자의 피해를 막지 못함.",
    "<b>D:</b> 거절 이유는 맞지만 다음 조치가 <b>모든 환자 메시지에서 Claude 제외</b>임. 의료진이 검토할 초안 작성처럼 맡길 수 있는 부분까지 포기함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "제안 안에서 넘길 수 없는 판단과 맡길 수 있는 작업을 나눠 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "6.2",
  "lvl": "기초",
  "q": "A legal operations specialist, Dana, hears a teammate tell others that incognito chats \"delete everything right away,\" so confidential settlement drafts are fine to paste there. The drafts are not regulated data, and the network's policy allows them in the approved workspace. Dana wants to give the team one accurate statement about what incognito chats do and do not control. Which statement is accurate?",
  "ko": "법무 운영 담당자 Dana는 팀원이 \"시크릿 채팅은 모든 것을 바로 지운다\"며 기밀 합의서 초안을 거기에 붙여 넣어도 된다고 말하는 것을 들음. 초안은 규제 대상 데이터가 아니고, 병원 네트워크 정책은 승인된 워크스페이스에서 쓰는 것을 허용함. Dana는 시크릿 채팅이 무엇을 통제하고 무엇을 통제하지 않는지 팀에 정확한 설명 하나를 주려 함. 정확한 설명은 무엇인가?",
  "opts": [
   {
    "t": "Incognito keeps the chat out of history and Memory, and also removes it from retention, so it suits any confidential draft.",
    "ko": "시크릿 채팅은 대화를 기록과 메모리에서 빼고 보관 대상에서도 없애므로 어떤 기밀 초안에도 맞음"
   },
   {
    "t": "Incognito keeps the chat out of history and Memory, but retention still applies and it does not decide what may be shared.",
    "ko": "시크릿 채팅은 대화를 기록과 메모리에서 빼지만, 보관은 그대로 적용되고 무엇을 넣어도 되는지는 정하지 않음",
    "ok": true
   },
   {
    "t": "Incognito keeps the chat out of history and Memory, and that step is what makes a confidential draft allowed to share.",
    "ko": "시크릿 채팅은 대화를 기록과 메모리에서 빼며, 그 덕분에 기밀 초안을 넣어도 되는 것이 됨"
   },
   {
    "t": "Incognito works the same as telling Claude not to remember the chat, so either one is enough for confidential drafts.",
    "ko": "시크릿 채팅은 Claude에게 대화를 기억하지 말라고 지시하는 것과 같으므로 둘 중 하나면 기밀 초안에 충분함"
   }
  ],
  "explain": {
   "good": "시크릿 채팅은 그 대화를 대화 기록과 메모리에서 빼는 설정임. 보관은 기본 기간과 조직 보관 정책에 따라 남고, 그 데이터를 넣어도 되는지는 정책이 정함.",
   "wrongs": [
    "<b>A:</b> 효과에 <b>보관 삭제</b>까지 넣음. 시크릿 채팅도 보관되며 조직 보관 정책이 그대로 적용됨.",
    "<b>C:</b> 효과에 <b>허용 여부 결정</b>까지 넣음. 시크릿 채팅은 기록 여부만 정하고 허용 여부는 바꾸지 못함.",
    "<b>D:</b> Claude에게 하는 지시는 통제 수단이 아님. 시크릿 채팅과 같은 효과를 내지 못함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "기록, 보관, 허용 여부 세 가지를 시크릿 채팅이 각각 다루는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "6.2",
  "lvl": "실전",
  "q": "A product manager for the fitness tracker, Jonah, wants Claude to turn a pre-launch product roadmap into a one-page briefing for executives. The roadmap is an internal draft, but one section contains a partner company's cost figures shared under a non-disclosure agreement. The briefing does not need the partner's figures. A colleague says the briefing is internal-only, so the whole roadmap can go in as is. What is the MOST appropriate approach?",
  "ko": "피트니스 트래커의 제품 관리자 Jonah가 출시 전 제품 로드맵을 Claude로 임원용 한 장 요약으로 만들려 함. 로드맵은 내부 초안이지만, 한 부분에 비밀 유지 계약으로 받은 협력사의 원가 수치가 들어 있음. 요약에는 협력사 수치가 필요 없음. 동료는 요약이 내부용이니 로드맵 전체를 그대로 넣어도 된다고 말함. 가장 적절한 방식은 무엇인가?",
  "opts": [
   {
    "t": "Remove the partner's NDA figures, confirm policy allows the pre-launch roadmap in this workspace, then upload the rest.",
    "ko": "협력사의 비밀 유지 수치를 빼고, 이 워크스페이스에서 출시 전 로드맵을 써도 되는지 정책을 확인한 뒤 나머지를 올리기",
    "ok": true
   },
   {
    "t": "Confirm policy allows the pre-launch roadmap in this workspace, then upload it with the partner's NDA figures included.",
    "ko": "이 워크스페이스에서 출시 전 로드맵을 써도 되는지 정책을 확인한 뒤, 협력사의 비밀 유지 수치까지 포함해 올리기"
   },
   {
    "t": "Upload the roadmap with the partner's NDA figures, since the briefing is internal-only and will not leave the company.",
    "ko": "요약은 내부용이고 회사 밖으로 나가지 않으니 협력사의 비밀 유지 수치까지 포함해 로드맵을 올리기"
   },
   {
    "t": "Confirm policy allows the pre-launch roadmap, upload it whole, and tell Claude to leave the partner's NDA figures out.",
    "ko": "출시 전 로드맵에 대해 정책을 확인하고 전체를 올린 뒤, 협력사의 비밀 유지 수치는 빼라고 Claude에게 지시하기"
   }
  ],
  "explain": {
   "good": "제3자에 대한 비밀 유지 의무가 걸린 수치는 빨강 등급이고, 요약에 필요 없으므로 빼는 것이 맞음. 출시 전 로드맵은 노랑 등급이라 정책을 확인한 뒤 씀. 내부용이라는 목적은 등급을 낮추지 않음.",
   "wrongs": [
    "<b>B:</b> 정책은 확인하지만 다음 단계에서 <b>비밀 유지 수치까지 업로드</b>함. 필요 없는 빨강 등급 정보를 넣음.",
    "<b>C:</b> 근거가 <b>내부용이라는 목적</b>임. 목적은 자료의 등급을 낮추지 않음.",
    "<b>D:</b> 빼는 방법이 <b>Claude에게 한 지시</b>임. 지시해도 수치는 이미 전송됨."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "한 파일 안에서 등급이 다른 부분과, 요약에 실제로 필요한 부분을 나눠 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s1",
  "ts": "6.2",
  "lvl": "실전",
  "multi": 2,
  "q": "A finance analyst, Wei, must run code-executed analysis on a confidential acquisition model. Her company approves this data in its claude.ai workspace, but policy says the analysis must not carry over into later conversations. Wei opened an incognito chat to do the work and found that she could not run the analysis there. Her deadline is tomorrow morning. Which TWO actions should she take now? (Select TWO.)",
  "ko": "재무 분석가 Wei가 기밀 인수 모델을 코드 실행으로 분석해야 함. 회사는 claude.ai 워크스페이스에서 이 데이터를 쓰도록 승인했지만, 정책은 분석 내용이 이후 대화로 이어지지 않아야 한다고 정함. Wei는 시크릿 채팅을 열어 작업하려 했지만 그곳에서는 분석을 실행할 수 없었음. 마감은 내일 아침임. 지금 해야 할 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Run the analysis in a normal chat instead of incognito, and tell Claude not to remember anything from that conversation.",
    "ko": "시크릿 채팅 대신 일반 대화에서 분석하고, 그 대화 내용을 아무것도 기억하지 말라고 Claude에게 지시하기"
   },
   {
    "t": "Recognize that incognito chats in the new Claude environment do not offer code execution, so she needs another memory control.",
    "ko": "새 Claude 환경의 시크릿 채팅에서는 코드 실행을 쓸 수 없으므로 다른 메모리 통제 방법이 필요하다는 점을 알기",
    "ok": true
   },
   {
    "t": "Run the analysis in a normal chat instead of incognito, then delete that conversation so it is removed from retention.",
    "ko": "시크릿 채팅 대신 일반 대화에서 분석하고, 보관 대상에서 빠지도록 끝난 뒤 그 대화를 삭제하기"
   },
   {
    "t": "Run the analysis in a separate Project, or with memory turned off for that conversation, instead of incognito.",
    "ko": "시크릿 채팅 대신 분리된 프로젝트에서, 또는 그 대화의 메모리를 끈 상태에서 분석하기",
    "ok": true
   },
   {
    "t": "Paste the model's numbers into the incognito chat as plain text, and have Claude estimate the results there without code execution.",
    "ko": "모델의 숫자를 시크릿 채팅에 일반 글로 붙여 넣고, 코드 실행 없이 그곳에서 Claude에게 결과를 추정하게 하기"
   }
  ],
  "explain": {
   "good": "새 Claude 환경의 시크릿 채팅에서는 파일 생성과 코드 실행을 쓸 수 없음. 코드 실행 분석이 필요하면서 대화 사이에 남으면 안 될 때는 대화별 메모리 끄기나 분리된 프로젝트를 씀.",
   "wrongs": [
    "<b>A:</b> 통제 수단이 <b>Claude에게 한 지시</b>임. 지시는 메모리 설정이 아님.",
    "<b>C:</b> 사후 삭제로 <b>보관까지 없앤다</b>고 봄. 대화를 지워도 이미 올린 데이터는 전송된 상태이고, 이후 대화로 이어지는 것을 막는 설정도 아님.",
    "<b>E:</b> 정확한 계산이 필요한 분석을 <b>추정</b>으로 대신함. 보고할 숫자는 계산으로 확인해야 함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "코드 실행과 대화 간 분리를 함께 채울 수 있는 설정이 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "6.2",
  "lvl": "기초",
  "q": "A marketing analyst, Elena, has an anonymous customer survey already aggregated into counts by age band and region, and it is approved for company-wide sharing. She wants Claude to find the strongest trends and report exact percentages to leadership. A cautious colleague suggests removing the age bands, using an incognito chat, and getting manager sign-off first. What is the MOST appropriate approach?",
  "ko": "마케팅 분석가 Elena에게는 연령대와 지역별 응답 수로 이미 집계된 익명 고객 설문이 있고, 이 자료는 회사 전체 공유가 승인됨. Elena는 Claude로 가장 뚜렷한 추세를 찾고 정확한 비율을 경영진에게 보고하려 함. 조심스러운 동료는 연령대를 지우고, 시크릿 채팅을 쓰고, 관리자 승인부터 받으라고 제안함. 가장 적절한 방식은 무엇인가?",
  "opts": [
   {
    "t": "Use the aggregated survey as it is, and have Claude estimate the percentages in chat without running any calculations.",
    "ko": "집계된 설문을 그대로 쓰되, 계산을 실행하지 않고 대화에서 Claude가 비율을 추정하게 하기"
   },
   {
    "t": "Use the aggregated survey without the age bands, and have Claude calculate the percentages in an incognito chat after sign-off.",
    "ko": "연령대를 뺀 집계 설문을 쓰고, 관리자 승인 후 시크릿 채팅에서 Claude가 비율을 계산하게 하기"
   },
   {
    "t": "Use the aggregated survey as it is, and have Claude calculate the percentages with code execution before reporting them.",
    "ko": "집계된 설문을 그대로 쓰고, 보고하기 전에 Claude가 코드 실행으로 비율을 계산하게 하기",
    "ok": true
   },
   {
    "t": "Get manager sign-off first, then use the full aggregated survey in an incognito chat so that nothing from it stays in Memory.",
    "ko": "먼저 관리자 승인을 받은 뒤, 메모리에 아무것도 남지 않도록 시크릿 채팅에서 집계 설문 전체를 쓰기"
   }
  ],
  "explain": {
   "good": "익명이고 집계된 자료이며 넓은 공유가 승인되어 초록 등급이라 별도 통제 없이 씀. 경영진에게 보고할 정확한 비율은 코드 실행으로 계산해 확인함.",
   "wrongs": [
    "<b>A:</b> 자료 판단은 맞지만 비율을 <b>추정</b>함. 보고할 숫자는 계산으로 확인해야 함.",
    "<b>B:</b> 필요 없는 통제를 더하다 <b>연령대</b>까지 지움. 분석에 필요한 정보가 사라지고, 새 Claude 환경의 시크릿 채팅에서는 코드 실행도 쓸 수 없음.",
    "<b>D:</b> 초록 등급 자료에는 승인 절차와 시크릿 채팅이 필요 없음. 정확한 비율을 계산하는 방법도 빠짐."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "이 자료의 등급과 보고할 숫자에 필요한 정확도를 함께 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "6.3",
  "lvl": "기초",
  "q": "A recruiting coordinator, Tariq, connected Gmail and Google Drive to Claude last spring, when his work included screening candidate emails. His task has since changed: he now only drafts job postings from templates stored in one Drive folder. Both connectors are still on. This week his manager asked everyone to review their Claude setups against the governance standards. What should Tariq do next?",
  "ko": "채용 코디네이터 Tariq는 지원자 이메일 선별 업무를 하던 지난봄에 Gmail과 Google Drive를 Claude에 연결함. 이후 업무가 바뀌어 지금은 Drive 폴더 하나에 있는 양식으로 채용 공고 초안만 씀. 두 커넥터는 아직 켜져 있음. 이번 주에 관리자는 모두에게 거버넌스 기준에 맞춰 Claude 설정을 점검하라고 요청함. Tariq는 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Review the connections for his current task, keep only the Drive access the postings need, and disconnect Gmail.",
    "ko": "지금 업무에 맞춰 연결을 점검하고, 공고에 필요한 Drive 접근만 남기고 Gmail은 연결 해제하기",
    "ok": true
   },
   {
    "t": "Review the connections at the next annual policy review, and keep Gmail connected in case candidate work returns.",
    "ko": "연결 상태는 다음 연간 정책 검토 때 보고, 지원자 업무가 다시 생길 수 있으니 Gmail은 연결해 두기"
   },
   {
    "t": "Keep both connections for his current task, and tell Claude in his instructions not to read Gmail for the postings.",
    "ko": "지금 업무에도 두 연결을 모두 두고, 공고 작업에서는 Gmail을 읽지 말라고 지침에 적기"
   },
   {
    "t": "Review the connections for his current task, keep Gmail and Drive, and add the calendar for more context.",
    "ko": "지금 업무에 맞춰 연결을 점검하되, Gmail과 Drive는 두고 맥락을 늘리려 캘린더도 추가하기"
   }
  ],
  "explain": {
   "good": "최소 권한 원칙에 따라 지금 업무에 필요한 서비스만 연결함. 업무가 바뀌면 연결도 다시 점검해야 하므로, 공고 작성에 필요 없는 Gmail은 연결을 끊음.",
   "wrongs": [
    "<b>B:</b> 점검 시점이 <b>다음 연간 검토</b>임. 업무가 바뀐 지금 필요 없는 접근이 계속 열려 있음.",
    "<b>C:</b> 통제 수단이 <b>지침 한 줄</b>임. 연결이 켜져 있는 한 접근은 그대로 있음.",
    "<b>D:</b> 점검은 했지만 결과가 <b>접근 확대</b>임. 필요 없는 Gmail을 두고 캘린더까지 더함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "지금 업무에 실제로 필요한 연결이 무엇인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s4",
  "ts": "6.3",
  "lvl": "기초",
  "q": "A communications officer, Ravi, used Claude to draft a public consultation summary for a city council client, then rewrote much of it and checked every figure against the original responses. The council's guidelines do not say whether AI assistance must be disclosed in public documents. A colleague argues that no disclosure is needed, because Ravi made the final edits himself. What is the MOST appropriate approach?",
  "ko": "커뮤니케이션 담당자 Ravi가 고객인 시의회의 공개 의견 수렴 결과 요약 초안을 Claude로 쓴 뒤, 상당 부분을 다시 쓰고 모든 수치를 원래 응답과 대조함. 시의회 지침에는 공개 문서에서 AI 지원 사실을 밝혀야 하는지에 대한 내용이 없음. 동료는 Ravi가 최종 수정을 직접 했으니 밝힐 필요가 없다고 주장함. 가장 적절한 방식은 무엇인가?",
  "opts": [
   {
    "t": "Note in the summary that staff checked every figure against the original responses, without mentioning AI.",
    "ko": "요약에 담당자가 모든 수치를 원래 응답과 대조했다는 점만 적고 AI는 언급하지 않기"
   },
   {
    "t": "Note in the summary that AI helped draft it and that staff checked every figure against the original responses.",
    "ko": "요약에 AI가 초안 작성을 도왔다는 점과 담당자가 모든 수치를 원래 응답과 대조했다는 점을 적기",
    "ok": true
   },
   {
    "t": "Note in the summary that AI helped draft it only if a resident asks, since the guidelines do not require it.",
    "ko": "지침에 요구가 없으니 주민이 물을 때만 AI가 초안 작성을 도왔다고 요약에 적기"
   },
   {
    "t": "Ask Claude whether the council guidelines require disclosure, and follow its answer for this and future summaries.",
    "ko": "시의회 지침이 공개를 요구하는지 Claude에게 묻고, 이번과 앞으로의 요약에 그 답을 따르기"
   }
  ],
  "explain": {
   "good": "공개 요구 여부가 불확실할 때는 숨기기보다 공개하는 것이 책임 있는 기본값임. 사람이 최종 수정했다는 사실이 공개를 대신하지 않으며, 확인 내용을 함께 밝히면 읽는 사람이 판단하기 쉬워짐.",
   "wrongs": [
    "<b>A:</b> 확인 사실만 적고 <b>AI 사용은 숨김</b>. 사람이 수정하고 확인했다는 점이 공개를 대신하지 않음.",
    "<b>C:</b> 공개 조건이 <b>주민이 물을 때만</b>임. 불확실할 때의 기본값은 먼저 공개하는 것임.",
    "<b>D:</b> 판단을 <b>Claude</b>에게 맡김. 지침 해석은 시의회의 판단이고, 불확실하면 공개가 기본값임."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "최종 수정을 사람이 했다는 사실이 무엇을 대신하고 무엇을 대신하지 못하는지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s2",
  "ts": "6.3",
  "lvl": "실전",
  "q": "A recruiting team at a hospital network uses Claude to draft summaries of interview feedback for each candidate before hiring panels meet. Their current plan is to fact-check each summary against the interviewers' notes now, and to review the summaries for bias later at a separate quarterly ethics meeting. Talent lead Jun asks whether the plan is sound before the next hiring cycle. What is the MOST appropriate change?",
  "ko": "병원 네트워크의 채용팀이 채용 심사위원회가 열리기 전에 후보자별 면접 의견 요약 초안을 Claude로 씀. 지금 계획은 각 요약을 면접관 메모와 바로 사실 대조하고, 편향 점검은 나중에 분기별 윤리 회의에서 따로 하는 것임. 인재 책임자 Jun은 다음 채용 주기 전에 이 계획이 괜찮은지 물음. 가장 적절한 변경은 무엇인가?",
  "opts": [
   {
    "t": "Add bias and fairness checks to the quarterly ethics meeting, after the hiring panels have used the summaries.",
    "ko": "채용 심사위원회가 요약을 쓴 뒤 분기별 윤리 회의에 편향과 공정성 점검을 넣기"
   },
   {
    "t": "Add bias and fairness checks by asking Claude to rate the fairness of each summary before the hiring panel uses it.",
    "ko": "심사위원회가 쓰기 전에 Claude에게 요약마다 공정성 점수를 매기게 해서 편향과 공정성을 점검하기"
   },
   {
    "t": "Switch to a more capable model for the summaries, so that a separate bias check is no longer needed at all.",
    "ko": "요약에 더 성능 좋은 모델을 써서 별도의 편향 점검이 아예 필요 없게 하기"
   },
   {
    "t": "Add bias and fairness checks to the same review that fact-checks each summary, before the hiring panel uses it.",
    "ko": "심사위원회가 쓰기 전에, 요약을 사실 대조하는 같은 검토에 편향과 공정성 점검을 넣기",
    "ok": true
   }
  ],
  "explain": {
   "good": "편향, 공정성 점검은 별도 활동으로 미루지 않고 평소 결과 검토에 포함함. 요약이 채용 결정에 쓰이기 전에 사실 대조와 같은 시점에 확인해야 불이익을 막을 수 있음.",
   "wrongs": [
    "<b>A:</b> 점검 시점이 <b>요약을 쓴 뒤</b>임. 채용 결정에 이미 반영된 불이익은 되돌리기 어려움.",
    "<b>B:</b> 점검하는 주체가 <b>Claude</b>임. 같은 모델의 자기 평가는 공정성의 근거가 아님.",
    "<b>C:</b> 프롬프트와 질문의 틀에서 생기는 편향은 모델과 무관함. 점검은 그대로 필요함."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "편향 점검이 요약이 쓰이기 전인지 후인지 볼 것."
 },
 {
  "set": 2,
  "sc": "m2s3",
  "ts": "6.3",
  "lvl": "실전",
  "multi": 2,
  "q": "A customer success director, Mónica, reviews two incidents with the governance team. First, agents summarized recorded customer calls with Claude, and the AI policy has no clause on call recordings. Second, agents used personal Claude accounts even though the policy already lists the approved workspace; they say no one ever told them about it. Mónica wants a separate fix for each incident. Which TWO responses are MOST appropriate? (Select TWO.)",
  "ko": "고객 성공 이사 Mónica가 거버넌스 담당과 두 사건을 검토함. 첫째, 상담원들이 녹음된 고객 통화를 Claude로 요약했는데, AI 정책에는 통화 녹음에 관한 조항이 없음. 둘째, 정책에 승인된 워크스페이스가 이미 명시되어 있는데도 상담원들이 개인 Claude 계정을 씀. 상담원들은 아무도 알려 주지 않았다고 말함. Mónica는 사건마다 따로 맞는 조치를 하려 함. 가장 적절한 대응 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "For the call recordings, ask governance to add a clause, and set a conservative interim rule until it is written.",
    "ko": "통화 녹음은 거버넌스 담당에게 조항 추가를 요청하고, 조항이 생길 때까지 보수적인 임시 규칙을 두기",
    "ok": true
   },
   {
    "t": "For the call recordings, apply the closest customer data clause broadly, and continue until governance writes a clause.",
    "ko": "통화 녹음은 가장 비슷한 고객 데이터 조항을 넓게 적용하고, 거버넌스 담당이 조항을 만들 때까지 계속 진행하기"
   },
   {
    "t": "For the personal accounts, ask governance to add a new clause on accounts, and wait for it before briefing agents.",
    "ko": "개인 계정은 거버넌스 담당에게 계정 조항을 새로 만들어 달라고 하고, 조항이 나온 뒤에 상담원에게 안내하기"
   },
   {
    "t": "For the personal accounts, brief agents on the approved workspace, and add it to onboarding and the pre-task checklist.",
    "ko": "개인 계정은 상담원에게 승인된 워크스페이스를 안내하고, 신규 입사자 자료와 업무 전 점검표에 넣기",
    "ok": true
   },
   {
    "t": "For both incidents, recirculate the full AI policy to all agents and have each of them sign it again this month.",
    "ko": "두 사건 모두 AI 정책 전문을 상담원 전원에게 다시 배포하고 이번 달에 각자 다시 서명받기"
   }
  ],
  "explain": {
   "good": "통화 녹음은 조항이 없는 정책 공백이라 거버넌스 담당에게 보완을 요청하고 그동안 보수적인 임시 규칙을 둠. 개인 계정은 조항이 있는데 몰랐던 교육 공백이라 안내와 점검표로 고침.",
   "wrongs": [
    "<b>B:</b> 정책 공백에 <b>비슷한 조항을 넓게 해석</b>해 계속 진행함. 근거 없는 판단으로 데이터가 나감.",
    "<b>C:</b> 교육 공백을 <b>정책 공백</b>으로 봄. 조항은 이미 있으므로 새 조항을 기다릴 필요가 없음.",
    "<b>E:</b> 두 공백을 구분하지 않음. 정책 공백이면 문서에 답이 없고, 교육 공백이면 다시 받아도 행동이 바뀌지 않음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "두 사건 각각에서 정책에 조항이 있는지부터 확인해 볼 것."
 }
];
