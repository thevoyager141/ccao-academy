/* 학습 코스: 응시일에서 거꾸로 계산한 21일 순서
   items: {t:"lesson"|"test"|"exam"|"do", pk, id, label, url}
   t:"do" = 사이트 밖에서 하는 일(url이 있으면 공식 강좌 링크) */
(function(){
  var P = "https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/";
  function L(pk, id){ return {t:"lesson", pk:pk, id:id}; }
  function T(pk, d){ return {t:"test", pk:pk, id:d+"test"}; }
  var KO = {1:"Claude 플랫폼과 모델 기초", 2:"프롬프트 작성과 작업 실행", 3:"Claude 결과 평가와 검증", 4:"업무 흐름 통합과 솔루션 설계", 5:"설정과 지식 관리", 6:"거버넌스, 위험, 책임 있는 사용", 7:"문제 해결과 최적화"};
  function M(n, slug, name, min){ return {t:"do", label:"공식 준비 강좌 모듈 "+n+" · "+KO[n]+"("+name+")", url:P+slug}; }
  window.CCAO_SPRINT = {
    days: 21,
    desc: "응시일에서 거꾸로 계산한 21일 순서. 공식 준비 강좌 모듈, 같은 단원의 레슨, 미니테스트 순서로 진행.",
    weeks: [
      {no:1, title:"시험 구조 · 요청 작성 · 기능 선택", desc:"시험 형태와 판단 원칙, D1과 D3"},
      {no:2, title:"결과 검증 · 업무 적용", desc:"D2와 D4"},
      {no:3, title:"설정 · 거버넌스 · 실전", desc:"D5와 D6, 모의고사와 복습"}
    ],
    plan: [
      {d:1, w:1, title:"시험 구조와 판단 원칙", why:"출제 단원과 비중, 문항 구조, 판단 원칙을 먼저 확인. 이후 해설의 기준.", items:[L("p0","p0l1"), L("p0","p0l2")]},
      {d:2, w:1, title:"시험 영어와 공식 모듈 2", items:[L("p0","p0l3"), M(2,"prompting-task-execution","Prompting & Task Execution",53)]},
      {d:3, w:1, title:"D1 ① 프롬프트 작성과 작업 분해", items:[L("p1","p2c1"), L("p1","p2c2")]},
      {d:4, w:1, title:"D1 ② 작업 유형별 전략과 반복 수정", items:[L("p1","p2c4"), L("p1","p2c3")]},
      {d:5, w:1, title:"D1 ③ 원인 진단 + 미니테스트", items:[M(7,"troubleshooting-optimization","Troubleshooting & Optimization",30), L("p1","p7c1"), T("p1","d1")]},
      {d:6, w:1, title:"D3 ① 공식 모듈 1과 기능 선택", items:[M(1,"claude-platform-model-foundations","Claude Platform & Model Foundations",59), L("p3","p1c1")]},
      {d:7, w:1, title:"D3 ② 모델·노력 수준·컨텍스트 + 미니테스트", items:[L("p3","p1c2"), L("p3","p1c3"), L("p3","p1c4"), T("p3","d3")]},
      {d:8, w:2, title:"D2 ① 공식 모듈 3과 결과 평가", items:[M(3,"evaluating-validating-claudes-output","Evaluating & Validating Claude's Output",74), L("p2","p3c1")]},
      {d:9, w:2, title:"D2 ② 환각 찾기와 사실 확인", items:[L("p2","p3c2"), L("p2","p3c3")]},
      {d:10, w:2, title:"D2 ③ 사람 검토 기준과 독자별 수정", items:[L("p2","p3c4"), L("p2","p3c5")]},
      {d:11, w:2, title:"D2 ④ 출력 형식 + 미니테스트", items:[L("p2","p3c6"), T("p2","d2")]},
      {d:12, w:2, title:"D4 ① 공식 모듈 4와 요구사항 분석", items:[M(4,"workflow-integration-solution-design","Workflow Integration & Solution Design",63), L("p4","p4c1")]},
      {d:13, w:2, title:"D4 ② 조사·분석과 실행 계획", items:[L("p4","p4c2"), L("p4","p4c3")]},
      {d:14, w:2, title:"D4 ③ 위임·반복 업무 흐름·이해관계자 설명 + 미니테스트", items:[L("p4","p4c4"), L("p4","p7c3"), L("p4","p4c5"), T("p4","d4")]},
      {d:15, w:3, title:"D5 ① 공식 모듈 5와 프로젝트 설정", items:[M(5,"configuration-knowledge-management","Configuration & Knowledge Management",47), L("p5","p5c1"), L("p5","p5c2")]},
      {d:16, w:3, title:"D5 ② 고정 지시와 설정 유지", items:[L("p5","p5c3"), L("p5","p5c4")]},
      {d:17, w:3, title:"D5 ③ 결과에 따른 설정 조정 + 미니테스트", items:[L("p5","p7c2"), T("p5","d5")]},
      {d:18, w:3, title:"D6 ① 공식 모듈 6과 사용 사례·데이터 판단", items:[M(6,"governance-risk-responsible-use","Governance, Risk & Responsible Use",55), L("p6","p6c1"), L("p6","p6c2")]},
      {d:19, w:3, title:"D6 ② 조직 정책과 윤리 + 미니테스트", items:[L("p6","p6c3"), L("p6","p6c4"), T("p6","d6")]},
      {d:20, w:3, title:"모의고사 1회", why:"120분을 연속으로 확보한 뒤 응시. 끝나면 단원별 정답률 확인.", items:[{t:"exam", pk:"p8", id:"exam"}]},
      {d:21, w:3, title:"시험 전날 복습", why:"새 내용 대신 판단 원칙·선택표와 모의고사 오답 해설만 다시 확인.", items:[{t:"do", label:"부록: 판단 원칙 · 상황별 선택표", go:"appendix"}, {t:"do", label:"모의고사 오답 해설 다시 읽기 (모의고사 결과 화면)", go:"exam"}]}
    ]
  };
})();
