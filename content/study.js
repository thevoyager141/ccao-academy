/* 직접 써 보기
   1단계: 업무 처리 흐름 지도의 굵은 글씨(상자 제목, 되돌아가는 줄, 공통 줄)를 빈칸으로 두고 채움
   2단계: 지도의 상자마다 알아야 하는 개념을 주관식 문제로 풂
   keys는 답을 맞춰 볼 때 내 글에 들어갔는지 표시하는 핵심어 */
window.CCAO_STUDY = {
 "map": {
  "title": "업무 처리 흐름 지도",
  "blanks": {
   "m1": {
    "label": "① 상자 제목",
    "ans": "도구·모델 선택",
    "en": "Capability, Model, and Context Selection"
   },
   "m2": {
    "label": "② 상자 제목",
    "ans": "환경 설정",
    "en": "Configuration and Knowledge Management"
   },
   "m3": {
    "label": "③ 상자 제목",
    "ans": "요청 작성",
    "en": "Task Definition and Prompting"
   },
   "m4": {
    "label": "④ 상자 제목",
    "ans": "결과 검증·다듬기",
    "en": "Output Evaluation and Quality Control"
   },
   "m5": {
    "label": "⑤ 상자 제목",
    "ans": "업무 적용",
    "en": "Workflow Design and Integration"
   },
   "m6": {
    "label": "되돌아가는 줄의 시작",
    "ans": "결과 불량",
    "en": "generic or off-target output"
   },
   "m7": {
    "label": "되돌아가는 줄에서 하는 일",
    "ans": "원인 진단·수정",
    "en": "Prompt Diagnosis and Iteration, Configuration Lifecycle and Degradation"
   },
   "m8": {
    "label": "되돌아가는 곳",
    "ans": "②·③으로 복귀",
    "en": "restore performance"
   },
   "m9": {
    "label": "공통 줄 첫째",
    "ans": "데이터 민감도",
    "en": "data sensitivity"
   },
   "m10": {
    "label": "공통 줄 둘째",
    "ans": "조직 정책",
    "en": "organizational policy"
   },
   "m11": {
    "label": "공통 줄 셋째",
    "ans": "사람 검토와 승인",
    "en": "human review, human oversight"
   }
  },
  "setOf": {
   "m1": "q1",
   "m2": "q2",
   "m3": "q3",
   "m4": "q4",
   "m5": "q5",
   "m6": "q6",
   "m7": "q6",
   "m8": "q6",
   "m9": "q7",
   "m10": "q7",
   "m11": "q7"
  }
 },
 "sets": [
  {
   "id": "q1",
   "pos": "①",
   "zone": "pick",
   "dom": "D3",
   "groups": [
    {
     "h": "기능 고르기(Capability Selection)",
     "items": [
      {
       "q": "프로젝트(Projects)는 어떤 업무에 고르는 기능이고, 무엇을 갖추는가?",
       "name": "프로젝트(Projects)",
       "def": "같은 배경 설명을 매번 붙여넣는 반복 업무. 지침과 지식 기반(knowledge base)을 갖춤",
       "keys": [
        "반복",
        "지침",
        "지식 기반"
       ]
      },
      {
       "q": "아티팩트(Artifacts)는 어떤 결과물을 만들 때 쓰는가?",
       "name": "아티팩트(Artifacts)",
       "def": "받는 사람이 열어 보고 고쳐 쓸 문서, 표, 도구",
       "keys": [
        "고쳐 쓸",
        "문서"
       ]
      },
      {
       "q": "연구 기능(Research)과 채팅의 웹 검색(web search)은 각각 언제 쓰는가?",
       "name": "연구 기능(Research)과 웹 검색(web search)",
       "def": "여러 출처를 깊이 조사해 종합하면 연구 기능. 가벼운 최신 정보 확인은 채팅의 웹 검색(web search)",
       "keys": [
        "여러 출처",
        "깊이",
        "웹 검색",
        "최신"
       ]
      },
      {
       "q": "코드 실행(code execution) 분석은 어떤 일에 고르는가?",
       "name": "코드 실행(code execution)",
       "def": "보고에 쓰일 정확한 수치, 데이터 정리, 차트, 파일 생성",
       "keys": [
        "정확한 수치",
        "데이터",
        "차트"
       ]
      },
      {
       "q": "스킬(Skills)은 어떤 일에 쓰는 기능이고, 어느 범위에서 다시 쓸 수 있는가?",
       "name": "스킬(Skills)",
       "def": "정해진 절차를 매번 같은 방식으로 수행. 계정 단위라 여러 프로젝트에서 다시 씀",
       "keys": [
        "절차",
        "같은 방식",
        "계정"
       ]
      }
     ]
    },
    {
     "h": "모델과 노력 수준 고르기(Model and Effort Selection)",
     "items": [
      {
       "q": "모델 등급(model tier) Haiku, Sonnet, Opus, Fable은 각각 어떤 일에 맞는가?",
       "name": "모델 등급(model tier)",
       "def": "Haiku는 구조가 분명한 추출·분류를 대량으로, Sonnet은 역량과 속도의 균형, Opus는 미묘한 판단과 고객용·고위험 산출물(대신 느림), Fable은 Opus보다 역량이 높은 모델",
       "keys": [
        "Haiku",
        "대량",
        "Sonnet",
        "균형",
        "Opus",
        "고위험"
       ]
      },
      {
       "q": "노력 수준(effort)은 무엇을 조절하고, 노력 수준을 올려도 고쳐지지 않는 문제는 무엇인가?",
       "name": "노력 수준(effort)",
       "def": "같은 모델 안에서 생각의 깊이와 속도·사용량을 조절함. 모델이나 노력 수준을 올려도 낡은 자료나 빠진 정보는 고쳐지지 않음",
       "keys": [
        "같은 모델",
        "깊이",
        "사용량",
        "낡은 자료"
       ]
      }
     ]
    },
    {
     "h": "긴 대화와 기억 관리(Context and Memory Management)",
     "items": [
      {
       "q": "재시작(restart, 새 대화 열기)은 언제 하고, 새 대화를 열어도 그대로 이어지는 것은 무엇인가?",
       "name": "재시작(restart)",
       "def": "대화가 크게 어긋났거나 같은 업무의 새 과제를 시작할 때 새 대화를 엶. 프로젝트 지침과 지식 기반은 그대로 이어짐",
       "keys": [
        "어긋",
        "새 대화",
        "이어"
       ]
      },
      {
       "q": "요약 후 이어 가기(summarize)는 언제 하고, 요약에는 무엇을 담는가?",
       "name": "요약 후 이어 가기(summarize)",
       "def": "이어 가야 하는데 대화가 너무 길면 결정 사항, 진행 중 작업, 남은 질문을 요약받아 새 대화 첫머리에 붙임",
       "keys": [
        "요약",
        "결정",
        "새 대화"
       ]
      },
      {
       "q": "영구 저장(persist)은 어떤 정보를 어디에 저장하는 것이고, 고객별로 기억을 완전히 나누려면 무엇을 하는가?",
       "name": "영구 저장(persist)",
       "def": "앞으로 모든 대화에 필요한 정보는 메모리나 지식 기반에 저장함. 고객별로 기억을 완전히 나누려면 고객별 프로젝트에서 계정 메모리(account memory) 사용을 끔",
       "keys": [
        "메모리",
        "지식 기반",
        "계정 메모리"
       ]
      },
      {
       "q": "시크릿 채팅(incognito chat)은 무엇을 하고, 시크릿 채팅으로도 해결되지 않는 것은 무엇인가?",
       "name": "시크릿 채팅(incognito chat)",
       "def": "그 대화를 대화 기록과 메모리에서 뺌. 그래도 기본 30일 보관되고 조직 보관 정책이 적용되며, 민감한 데이터를 넣어도 되게 만들지는 않음",
       "keys": [
        "기록",
        "메모리",
        "보관",
        "넣어도"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "q2",
   "pos": "②",
   "zone": "setup",
   "dom": "D5",
   "groups": [
    {
     "h": "담을 곳 정하기(Project Configuration)",
     "items": [
      {
       "q": "프로젝트 지침(Project instructions)에는 무엇을 담는가? 예도 함께 쓰기.",
       "name": "프로젝트 지침(Project instructions)",
       "def": "항상 지킬 행동 규칙(출처 표시, 어조, 기본 형식)",
       "keys": [
        "행동 규칙",
        "항상"
       ]
      },
      {
       "q": "지식 기반(knowledge base)에는 무엇을 담는가? 예도 함께 쓰기.",
       "name": "지식 기반(knowledge base)",
       "def": "확인할 사실과 참고 자료(정책 원문, 브랜드 가이드)",
       "keys": [
        "사실",
        "참고 자료"
       ]
      },
      {
       "q": "프로젝트 설정에서 스킬(Skills)에는 무엇을 담는가?",
       "name": "스킬(Skills)",
       "def": "순서가 있는 여러 단계 절차",
       "keys": [
        "순서",
        "절차"
       ]
      },
      {
       "q": "프로젝트 메모리(project memory)에는 무엇이 쌓이는가?",
       "name": "프로젝트 메모리(project memory)",
       "def": "진행 중인 결정, 선호, 관계자",
       "keys": [
        "결정",
        "선호",
        "관계자"
       ]
      },
      {
       "q": "커넥터(connectors)로는 어떤 데이터를 연결하는가?",
       "name": "커넥터(connectors)",
       "def": "매번 같은 곳에서 가져오는 데이터",
       "keys": [
        "같은 곳",
        "데이터"
       ]
      }
     ]
    },
    {
     "h": "설정 원칙(Connector and Knowledge Management, Persistent-Instruction Design)",
     "items": [
      {
       "q": "짝 연결 원칙(pairing rule)은 무엇이고, 그런 짝의 예는 무엇인가?",
       "name": "짝 연결 원칙(pairing rule)",
       "def": "규칙과 그 규칙이 쓰는 자료를 함께 설정함. 예: 지침과 지식 기반, 스킬과 지식 기반",
       "keys": [
        "규칙",
        "자료",
        "함께"
       ]
      },
      {
       "q": "고정 지시(persistent instructions)와 요청마다 주는 지시(per-request instructions)는 각각 무엇이고, 어디에 쓰는가?",
       "name": "고정 지시(persistent instructions)와 요청마다 주는 지시(per-request instructions)",
       "def": "매번 적용할 규칙은 프로젝트 지침에 두고, 이번 요청에만 해당하는 조건은 그 요청에 씀",
       "keys": [
        "매번",
        "지침",
        "이번 요청"
       ]
      },
      {
       "q": "자료를 업로드(upload)할지 커넥터(connector)로 연결할지는 무엇을 보고 정하는가?",
       "name": "업로드(upload)와 커넥터(connector)",
       "def": "매번 같은 곳에서 가져오고 자주 바뀌는 데이터는 커넥터(connector)로 연결함. 잘 바뀌지 않는 참고 문서는 지식 기반에 올림",
       "keys": [
        "자주 바뀌",
        "커넥터",
        "지식 기반"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "q3",
   "pos": "③",
   "zone": "prompt",
   "dom": "D1",
   "groups": [
    {
     "h": "요청 쓰기(Prompt Construction)",
     "items": [
      {
       "q": "프롬프트 다섯 요소(component stack)는 무엇이고, 가장 자주 빠지는 요소는 무엇을 말하는가?",
       "name": "프롬프트 다섯 요소(component stack)",
       "def": "역할(Role), 맥락(Context), 작업(Task), 제약(Constraints), 출력 형식(output format). 가장 자주 빠지는 요소는 맥락이고, 독자·상황·이전 결정·원자료처럼 Claude가 알 수 없는 배경을 말함",
       "keys": [
        "역할",
        "맥락",
        "작업",
        "제약",
        "출력 형식"
       ]
      },
      {
       "q": "작업 유형별 전략(task-type strategy)에서 분석, 조사, 초안, 브레인스토밍은 각각 프롬프트에서 무엇을 정해 주는가?",
       "name": "작업 유형별 전략(task-type strategy)",
       "def": "분석은 기준·범위·판단 방식, 조사는 질문·출처·인용 요구, 초안은 독자·어조·형식, 브레인스토밍(brainstorming)은 목표와 최소 기준만 좁게 정함",
       "keys": [
        "분석",
        "조사",
        "초안",
        "브레인스토밍"
       ]
      }
     ]
    },
    {
     "h": "큰 작업 나누기(Task Decomposition and Sequencing)",
     "items": [
      {
       "q": "작업 분해(task decomposition)는 무엇이고, 언제 하는가?",
       "name": "작업 분해(task decomposition)",
       "def": "여러 단계가 섞인 일은 한 프롬프트에 몰아넣지 않고 단계별로 나눠 요청함",
       "keys": [
        "단계",
        "나눠"
       ]
      },
      {
       "q": "중간 점검(validation checkpoint)은 언제 무엇을 하는 것인가?",
       "name": "중간 점검(validation checkpoint)",
       "def": "단계 사이에 중간 결과(intermediate output)를 확인한 뒤 다음 단계로 넘어감",
       "keys": [
        "중간 결과",
        "확인"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "q4",
   "pos": "④",
   "zone": "verify",
   "dom": "D2",
   "groups": [
    {
     "h": "평가하기(Output Evaluation and Fitness for Purpose)",
     "items": [
      {
       "q": "결과를 평가하는 검토 기준 3가지(accuracy, completeness, fitness for purpose)는 무엇인가?",
       "name": "검토 기준 3가지(accuracy, completeness, fitness for purpose)",
       "def": "요청한 내용을 빠짐없이 다뤘는가(completeness), 제공한 원자료와 일치하는가(accuracy), 전문 기준(단위, 근거, 확인 가능한 인용)을 갖췄는가(fitness for purpose)",
       "keys": [
        "빠짐없이",
        "원자료",
        "전문 기준"
       ]
      },
      {
       "q": "판정 3가지(classification)는 무엇이고, 각각 어떤 경우인가?",
       "name": "판정 3가지(classification)",
       "def": "바로 사용(ready to use), 수정 후 사용(requiring revision, 다시 요청하거나 손봐서 고칠 수 있는 결함), 사람의 수정 필요(requiring human correction, 전문 지식이나 사실 확인이 있어야 고칠 수 있음)",
       "keys": [
        "바로 사용",
        "수정 후 사용",
        "사람의 수정"
       ]
      }
     ]
    },
    {
     "h": "검증하기(Hallucination Detection and Verification)",
     "items": [
      {
       "q": "환각(hallucination) 신호는 무엇이고, 지어낸 내용이 확신 있게 나오는 전형적인 모습은 어떤가?",
       "name": "환각(hallucination) 신호",
       "def": "지어낸 인용과 수치(fabricated specifics), 앞뒤가 맞지 않는 내용(inconsistency), 편향(bias). 정확한 수치에 이름 붙은 출처가 달린 경우가 지어낸 내용이 확신 있게 나오는 전형적인 모습임",
       "keys": [
        "인용",
        "수치",
        "불일치",
        "편향"
       ]
      },
      {
       "q": "독립 검증(independent verification)은 누가 무엇과 대조하는 것이고, 확인되지 않는 내용은 어떻게 처리하는가?",
       "name": "독립 검증(independent verification)",
       "def": "수치와 인용은 사람이 원자료나 공신력 있는 출처와 직접 대조함(source checking). Claude에게 다시 확인시키는 것은 독립된 확인이 아님. 확인되지 않는 것만 빼거나 표시하고, 통째로 지우지 않음",
       "keys": [
        "원자료",
        "대조",
        "독립",
        "표시"
       ]
      }
     ]
    },
    {
     "h": "검토 깊이 정하기(Review Depth and Escalation)",
     "items": [
      {
       "q": "사람 검토(human review) 4기준은 무엇이고, 어떤 경우에 더 깊게 검토하는가?",
       "name": "사람 검토(human review) 4기준",
       "def": "오류 비용(Stakes), 되돌릴 수 있음(Reversibility), 청중(Audience), 규제 노출(Regulatory exposure). 밖으로 나가거나 되돌리기 어려우면 더 깊게 검토하고 정해진 사람이 확인함",
       "keys": [
        "오류 비용",
        "되돌릴",
        "청중",
        "규제"
       ]
      },
      {
       "q": "수확 체감(diminishing returns)이 보이면 어떻게 하는가? 어떤 상황을 말하는지도 쓰기.",
       "name": "수확 체감(diminishing returns)",
       "def": "프롬프트를 고쳐도 나아지지 않으면 반복을 멈추고 직접 편집함. 고위험 산출물이면 동료나 전문가 검토로 넘김",
       "keys": [
        "멈추",
        "직접 편집",
        "전문가"
       ]
      }
     ]
    },
    {
     "h": "형식 맞추기(Output Adaptation and Format Selection)",
     "items": [
      {
       "q": "출력 형식(output format) 다섯 가지는 무엇이고, 각각 어떤 경우에 쓰는가?",
       "name": "출력 형식(output format) 다섯 가지",
       "def": "읽고 끝낼 답은 대화 속 답변(inline response), 다듬어 다시 쓸 문서·도구는 아티팩트, 다른 도구나 사람이 받아 쓸 데이터는 구조화 데이터(structured data), 보고용 수치는 코드 실행 계산 결과(code-executed results), 정해진 양식의 Word·PowerPoint·Excel·PDF는 스킬로 만든 문서(Skill-produced documents)",
       "keys": [
        "대화 속",
        "아티팩트",
        "구조화",
        "코드 실행",
        "스킬"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "q5",
   "pos": "⑤",
   "zone": "apply",
   "dom": "D4",
   "groups": [
    {
     "h": "결과물 전 과정 잇기(End-to-End Deliverable Workflows)",
     "items": [
      {
       "q": "결과물 전 과정 흐름(deliverable lifecycle)은 어떤 단계가 어떤 순서로 이어지는가?",
       "name": "전 과정 흐름(deliverable lifecycle)",
       "def": "요구 사항 분석, 출처 있는 조사, 코드 실행으로 데이터 분석, 실행 계획(actionable plan)까지 이어서 Claude를 씀",
       "keys": [
        "요구 사항",
        "조사",
        "코드 실행",
        "실행 계획"
       ]
      }
     ]
    },
    {
     "h": "위임 나누기(Delegation and Workflow Redesign)",
     "items": [
      {
       "q": "위임 단계 중 'AI 실행(AI-executed)'은 어떤 단계에 맞는가?",
       "name": "AI 실행(AI-executed)",
       "def": "되돌릴 수 있고 위험이 낮은 기계적 단계(추출, 규칙 대조). 수치는 코드 실행",
       "keys": [
        "되돌릴",
        "기계적",
        "추출"
       ]
      },
      {
       "q": "위임 단계 중 '사람 검토(human-reviewed)'는 무엇을 말하고, 성립하려면 무엇이 정해져 있어야 하는가?",
       "name": "사람 검토(human-reviewed)",
       "def": "Claude가 만든 결과를 정해진 사람이 쓰기 전에 검토하고 결정함. 실제 검토자가 정해져 있어야 성립",
       "keys": [
        "검토",
        "정해진",
        "검토자"
       ]
      },
      {
       "q": "위임 단계 중 '사람 유지(human-retained)'는 어떤 단계에 해당하는가?",
       "name": "사람 유지(human-retained)",
       "def": "승인·거절, 금액 확정, 서명·발송처럼 책임이 걸리거나 되돌릴 수 없는 단계는 사람이 맡음",
       "keys": [
        "승인",
        "금액",
        "발송",
        "되돌릴 수 없는"
       ]
      },
      {
       "q": "위임(delegation) 판단 4기준은 무엇인가?",
       "name": "위임(delegation) 판단 4기준",
       "def": "되돌릴 수 있는가(Reversibility), 틀리면 손해가 큰가(Stakes), 사람의 판단이나 공감이 필요한가(Need for human judgment or empathy), 결과에 누가 답하는가(Accountability)",
       "keys": [
        "되돌릴",
        "손해",
        "공감",
        "누가"
       ]
      },
      {
       "q": "과도한 위임(over-delegation) 신호는 무엇인가?",
       "name": "과도한 위임(over-delegation) 신호",
       "def": "열어 보지 않고 승인함, 담당자가 근거를 설명하지 못함, 오류를 외부가 먼저 발견함, 바쁠 때마다 검토 관문을 건너뜀",
       "keys": [
        "열어 보지",
        "근거",
        "외부",
        "건너"
       ]
      }
     ]
    },
    {
     "h": "반복 운영하기(Repeatable Workflow Design)",
     "items": [
      {
       "q": "반복 업무의 마찰 신호(friction signals) 세 가지인 반복(Repetition), 수정(Correction), 편차(Variance)는 각각 무엇을 말하고, 어디로 옮겨 해결하는가?",
       "name": "마찰 신호(friction signals)와 옮길 곳",
       "def": "반복(Repetition, 매번 같은 자료를 붙여넣음)은 지식 기반·지침으로, 수정(Correction, 매번 같은 결함을 손으로 고침)은 지침·스킬로, 편차(Variance, 사람마다 결과가 다름)는 공유 스킬·지식 기반으로 옮김",
       "keys": [
        "반복",
        "수정",
        "편차",
        "공유 스킬"
       ]
      },
      {
       "q": "변경 확정 전 비교(consistency across runs and users)는 어떻게 하고, 효과는 무엇으로 측정하는가?",
       "name": "변경 확정 전 비교(consistency across runs and users)",
       "def": "바꾼 설정은 몇 회차 동안 기존 방식과 함께 돌려 비교한 뒤 확정함. 효과는 걸린 시간, 수정 횟수, 일관성으로 측정함",
       "keys": [
        "비교",
        "시간",
        "수정 횟수",
        "일관성"
       ]
      },
      {
       "q": "업무 흐름을 개발 조직에 넘길 신호(handoff)는 무엇인가?",
       "name": "개발 조직에 넘길 신호(handoff)",
       "def": "여러 사람이 매일 의존하는 도구가 되어 커넥터가 없는 사내 시스템 연동, 장애 대응 책임, 보안 검토가 필요해지는 경우",
       "keys": [
        "사내 시스템",
        "장애",
        "보안"
       ]
      }
     ]
    },
    {
     "h": "이해관계자에게 설명하기(Capability Communication)",
     "items": [
      {
       "q": "이해관계자에게 설명할 때 과장(overclaiming) 피하기는 무엇을 피하는 것이고, 청중별 강조점(audience calibration)은 무엇인가?",
       "name": "과장(overclaiming) 피하기와 청중별 강조점(audience calibration)",
       "def": "\"완전 자동화\", \"사람만큼 잘함\" 같은 과장이나 사람 확인 단계를 지우는 설명을 피함. 임원에게는 성과, 위험·보안 담당에게는 통제, 실무 책임자에게는 세부와 실패 유형을 강조하고, 사람 확인 단계는 모든 청중에게 밝힘",
       "keys": [
        "과장",
        "성과",
        "통제",
        "실패 유형",
        "사람 확인"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "q6",
   "pos": "↩",
   "zone": "fix",
   "dom": "D1 · D5",
   "groups": [
    {
     "h": "약한 결과 진단(Prompt Diagnosis)",
     "items": [
      {
       "q": "약한 결과의 진단 순서(diagnostic sequence)는 무엇이고, 왜 이 순서로 확인하는가?",
       "name": "진단 순서(diagnostic sequence)",
       "def": "명세, 대화 길이, 기능·모델, 설정, 과업 적합성 순서로 확인함. 앞쪽일수록 확인 비용이 낮고, 앞 단계를 배제한 뒤 다음으로 감",
       "keys": [
        "명세",
        "대화 길이",
        "모델",
        "설정",
        "과업 적합성"
       ]
      },
      {
       "q": "증상 시점으로 원인 가르기(attribute the deficiency)는 어떻게 하는가? 시점이나 모양마다 원인을 쓰기.",
       "name": "증상 시점으로 원인 가르기(attribute the deficiency)",
       "def": "새 대화 첫 응답부터 틀리면 명세 부족(under-specification), 대화 후반부터면 컨텍스트 과부하(context overload), 숫자만 틀리거나 깊이만 부족하면 기능·모델 선택 오류(wrong feature or model), 예전에는 됐으면 낡은 설정(stale configuration), 어떤 조정으로도 안 되면 기대 불일치(expectation mismatch)",
       "keys": [
        "첫 응답",
        "명세 부족",
        "후반",
        "과부하",
        "낡은 설정",
        "기대 불일치"
       ]
      }
     ]
    },
    {
     "h": "고치기(Iteration: iterate vs restart)",
     "items": [
      {
       "q": "같은 대화에서 고치기(iterate)는 언제 맞고, 어떻게 고치는가?",
       "name": "같은 대화에서 고치기(iterate)",
       "def": "빠진 정보만 보태면 되는 경우 같은 대화에서 구체적인 정보를 더해 고침",
       "keys": [
        "빠진 정보",
        "같은 대화"
       ]
      },
      {
       "q": "새 대화로 다시 시작(restart)하기는 언제 맞고, 새 대화에는 무엇을 주는가?",
       "name": "새 대화로 다시 시작(restart)",
       "def": "대화가 크게 어긋났거나 잘못된 전제가 계속 따라오면 새 대화를 열고 필요한 내용만 다시 줌",
       "keys": [
        "어긋",
        "전제",
        "새 대화"
       ]
      },
      {
       "q": "\"더 잘 써 줘\" 같은 막연한 수정 요청(ambiguous instruction)이 오답인 이유는 무엇인가?",
       "name": "막연한 수정 요청(ambiguous instruction) (오답)",
       "def": "\"더 잘 써 줘\", \"더 전문적으로\"는 무엇을 바꿀지 정하지 않아 표현만 바뀜. 같은 지시를 반복하는 것도 오답",
       "keys": [
        "막연",
        "반복"
       ]
      }
     ]
    },
    {
     "h": "설정 유지와 품질 저하(Configuration Lifecycle and Degradation)",
     "items": [
      {
       "q": "정기 점검(knowledge freshness)과 이전 버전(superseded document) 삭제는 얼마나 자주 무엇을 하는 것인가?",
       "name": "정기 점검(knowledge freshness)과 이전 버전(superseded document) 삭제",
       "def": "활성 프로젝트는 월 1회쯤 현재 업무와 대조함. 새 버전 문서를 올리면 이전 버전(superseded document)은 지움",
       "keys": [
        "점검",
        "이전 버전"
       ]
      },
      {
       "q": "메모리 관리 주기(memory lifecycle)는 어떤 단계로 이뤄지고, 그중 되돌릴 수 없는 것은 무엇인가?",
       "name": "메모리 관리 주기(memory lifecycle)",
       "def": "검토, 낡은 항목 수정·삭제, 큰 변경 전 내보내기(export), 필요하면 메모리 재설정(reset, 되돌릴 수 없음)",
       "keys": [
        "검토",
        "삭제",
        "내보내기",
        "재설정"
       ]
      },
      {
       "q": "품질 저하(degradation) 진단은 무엇을 먼저 의심하고, 원인을 어떻게 찾아 고치는가?",
       "name": "품질 저하(degradation) 진단",
       "def": "\"예전에는 됐음\"이면 설정 노후화(configuration drift)를 먼저 의심함. 바뀌지 않은 층은 원인이 될 수 없으므로 증상이 어느 층(지침, 지식 기반 자료, 스킬 버전, 쌓인 메모리)에서 왔는지 찾아 그 층을 고침. 모델이나 노력 수준을 바꾸는 것은 오답",
       "keys": [
        "노후화",
        "바뀌지 않은",
        "층",
        "메모리"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "q7",
   "pos": "공통",
   "zone": "gov",
   "dom": "D6",
   "groups": [
    {
     "h": "맡겨도 되는가(Use-Case Appropriateness)",
     "items": [
      {
       "q": "사용 사례(use case) 4기준은 무엇인가?",
       "name": "사용 사례(use case) 4기준",
       "def": "되돌릴 수 있는가(Reversibility), 오류의 결과(Consequence of error), 사람의 판단·공감이 필요한가(Need for human judgment or empathy), 책임 소재(Accountability)",
       "keys": [
        "되돌릴",
        "오류",
        "공감",
        "책임"
       ]
      },
      {
       "q": "사용 사례(use case) 3분류는 무엇이고, 어느 분류든 함께 해야 하는 일은 무엇인가?",
       "name": "사용 사례(use case) 3분류",
       "def": "적절(Appropriate), 안전장치 조건부 적절(Appropriate with safeguards), 부적절(Inappropriate). 어느 분류든 근거를 기록함",
       "keys": [
        "적절",
        "조건부",
        "부적절",
        "근거"
       ]
      },
      {
       "q": "조직 정책과 Anthropic 사용 정책(Usage Policy)이 부딪치면 어떻게 판단하는가?",
       "name": "Anthropic 사용 정책(Usage Policy)",
       "def": "조직 정책이 허용해도 Anthropic 사용 정책이 금지하는 용도는 부적절함",
       "keys": [
        "허용",
        "사용 정책",
        "부적절"
       ]
      },
      {
       "q": "스킬·커넥터(third-party Skills and connectors) 도입 심사에서 확인하는 세 가지는 무엇이고, 결과에 따라 어떻게 처리하는가?",
       "name": "스킬·커넥터(third-party Skills and connectors) 도입 심사",
       "def": "출처(Source), 접근 범위(Reach), 적합성(Appropriateness)을 확인함. 모두 통과하면 사용, 출처 불명이거나 접근이 과하면 관리자·보안 담당에게 넘김, 명백히 과도하면 쓰지 않음. 접근은 최소 권한(least privilege)",
       "keys": [
        "출처",
        "접근 범위",
        "적합성",
        "최소 권한"
       ]
      }
     ]
    },
    {
     "h": "넣어도 되는가(Data Protection in Practice)",
     "items": [
      {
       "q": "데이터 민감도(data sensitivity) 3등급은 무엇이고, 등급마다 어떻게 다루는가?",
       "name": "데이터 민감도(data sensitivity) 3등급",
       "def": "초록(Green, 공개·익명·집계 자료)은 그대로 사용. 노랑(Yellow, 내부 문서, 이름·연락처, 미발표 정보)은 정책 확인 후 필요 없는 식별 정보를 가리고 사용. 빨강(Red, 건강·금융·공공 규제 데이터, 계정 정보, 제3자 기밀)은 승인된 경로가 없으면 넣지 않음. 애매하면 더 민감한 쪽으로 취급",
       "keys": [
        "초록",
        "노랑",
        "빨강",
        "더 민감한"
       ]
      },
      {
       "q": "업로드 전 비식별 처리(de-identify before upload)는 무엇이고, 올린 뒤에 처리하면 왜 늦는가?",
       "name": "업로드 전 비식별 처리(de-identify before upload)",
       "def": "이름, 주소, 자유 서술 의견처럼 사람을 알아볼 수 있는 내용은 올리기 전에 가리거나(redaction) 익명화(anonymization)함. 올린 뒤에 익명화를 요청하면 이미 원본이 공유된 상태임",
       "keys": [
        "올리기 전",
        "익명",
        "이미"
       ]
      },
      {
       "q": "기능 설정의 한계(memory and incognito controls)에서 시크릿 채팅과 팀 전용 프로젝트는 각각 무엇을 다루고, 둘 다 바꾸지 못하는 것은 무엇인가?",
       "name": "기능 설정의 한계(memory and incognito controls)",
       "def": "시크릿 채팅(incognito chat)은 보관과 기억만 다루고(control retention and memory), 팀 전용 프로젝트는 볼 사람만 줄임. 둘 다 무엇이 공유되는지는 바꾸지 못함(do not change what is disclosed)",
       "keys": [
        "시크릿",
        "보관",
        "볼 사람"
       ]
      }
     ]
    },
    {
     "h": "정책과 윤리가 지켜지는가(Policy, Ethics, and Diligence)",
     "items": [
      {
       "q": "정책 공백(policy gap)은 어떤 상태이고, 이때 어떻게 대응하는가?",
       "name": "정책 공백(policy gap)",
       "def": "이 상황을 다루는 조항이 없는 상태. 혼자 해석하지 않고 거버넌스 담당에게 묻고, 답이 올 때까지 보수적인 임시 조치를 함. 비슷한 조항을 넓게 해석해 진행하면 오답",
       "keys": [
        "조항이 없",
        "거버넌스",
        "임시"
       ]
      },
      {
       "q": "교육 공백(training gap)은 어떤 상태이고, 이때 어떻게 대응하는가?",
       "name": "교육 공백(training gap)",
       "def": "조항은 있는데 사람이 모르거나 적용하지 못하는 상태. 안내와 교육을 하고 승인 경로를 가장 쉬운 기본값으로 만들어 점검표에 넣음. 정책 문서만 다시 배포하거나 개인 징계는 오답",
       "keys": [
        "조항",
        "교육",
        "기본값"
       ]
      },
      {
       "q": "윤리적 영향 점검(ethical risks)은 무엇을 보고, 어떤 질문을 던지는가?",
       "name": "윤리적 영향 점검(ethical risks)",
       "def": "편향(bias), 공정성(fairness), 투명성(transparency)을 점검함. 누가 영향을 받는가, 무엇이 잘못될 수 있는가, 공정한 결과는 어떤 모습인가, 어떤 공개가 필요한가를 묻고 추론을 기록함",
       "keys": [
        "편향",
        "공정성",
        "투명성",
        "기록"
       ]
      }
     ]
    }
   ]
  }
 ]
};
