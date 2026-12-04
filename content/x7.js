/* D7 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "ts": "1.3",
  "lvl": "기초",
  "q": "Lena, a market research analyst, picked the fastest model to keep things moving, then asked Claude in a fresh chat outside any Project to explain the underlying tensions across forty customer interview transcripts. She has added more background and clearer criteria three times. Each answer still lists surface-level themes with no interpretation, and the format rules she set are followed every time. What is the MOST likely cause?",
  "ko": "시장 조사 분석가 레나는 작업 속도를 위해 가장 빠른 모델을 골랐고, 프로젝트 밖의 새 채팅에서 고객 인터뷰 기록 40건에 깔린 숨은 긴장 관계를 설명해 달라고 요청함. 배경과 기준을 세 번에 걸쳐 더 분명하게 보탰음. 답변은 여전히 해석 없이 겉으로 드러난 주제만 나열하고, 레나가 정한 형식 규칙은 매번 지켜짐. 가장 가능성이 높은 원인은 무엇인가?",
  "opts": [
   {
    "t": "The answers stay at surface level across all three rounds because the fast model she chose does not suit deep interpretation.",
    "ko": "세 라운드 내내 답이 얕은 것은 레나가 고른 빠른 모델이 깊은 해석에 맞지 않기 때문임",
    "ok": true
   },
   {
    "t": "The answers stay at surface level across all three rounds because her request still lacks the background and criteria Claude needs.",
    "ko": "세 라운드 내내 답이 얕은 것은 요청에 Claude가 필요한 배경과 기준이 아직 빠져 있기 때문임"
   },
   {
    "t": "The answers stay at surface level across all three rounds because the chat has grown too long to keep her criteria in view.",
    "ko": "세 라운드 내내 답이 얕은 것은 채팅이 너무 길어져 레나의 기준이 약해졌기 때문임"
   },
   {
    "t": "The answers stay at surface level across all three rounds because outdated Project instructions steer the analysis to old themes.",
    "ko": "세 라운드 내내 답이 얕은 것은 낡은 프로젝트 지침이 분석을 옛 주제로 이끌기 때문임"
   }
  ],
  "explain": {
   "good": "배경과 기준을 세 번 보강해도 같은 얕음이 반복되고 형식 규칙은 계속 지켜짐. 요청 부족이나 긴 대화 문제로 보기 어렵고, 속도 위주로 고른 모델 등급이 깊은 해석에 맞지 않는 것이 원인임. 이럴 때는 Sonnet이나 Opus 같은 상위 모델로 바꿈.",
   "wrongs": [
    "<b>B:</b> 원인을 <b>요청 부족</b>으로 봄. 이미 세 번 보강했는데도 같은 얕음이 반복되므로 내용을 더 늘려도 해결되지 않음.",
    "<b>C:</b> 원인을 <b>긴 대화</b>로 봄. 형식 규칙이 매번 지켜지고 있어 초반 지시가 약해진 증상과 맞지 않음.",
    "<b>D:</b> 프로젝트 밖의 새 채팅이라 <b>프로젝트 지침</b>이 쓰이지 않음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "이미 바꿔 본 것, 계속 지켜지고 있는 것, 처음에 고른 것을 함께 볼 것."
 },
 {
  "ts": "1.3",
  "lvl": "실전",
  "multi": 2,
  "q": "After one disappointing output, a project manager tells the team, \"Claude just can't do risk registers,\" and a colleague suggests switching to another AI tool. The output listed vague risks without the likelihood and impact ratings the team uses. The request was a single line typed into a chat that has run all week across several projects. Which TWO checks should come FIRST? (Select TWO.)",
  "ko": "한 번 실망스러운 결과를 받은 뒤 프로젝트 매니저가 팀에 \"Claude는 위험 관리 대장을 못 만들어\"라고 말하고, 동료는 다른 AI 도구로 바꾸자고 제안함. 결과에는 팀이 쓰는 발생 가능성과 영향도 등급 없이 모호한 위험만 나열됨. 요청은 여러 프로젝트를 일주일 내내 다뤄 온 채팅에 입력한 한 줄이었음. 가장 먼저 해야 할 점검 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Check whether the request stated the register's columns, the rating scale, and who will read it.",
    "ko": "요청에 대장의 열 구성, 등급 기준, 읽을 사람이 들어 있었는지 점검하기",
    "ok": true
   },
   {
    "t": "Check whether the week-long chat has become overloaded, and retry in a new conversation if so.",
    "ko": "일주일 동안 이어 온 채팅이 과부하 상태인지 점검하고, 그렇다면 새 대화에서 다시 시도하기",
    "ok": true
   },
   {
    "t": "Check whether the week-long chat works better with the most capable model, and resend the same request if so.",
    "ko": "일주일 동안 이어 온 채팅에서 가장 역량 높은 모델이 나은지 점검하고, 그렇다면 같은 요청을 다시 보내기"
   },
   {
    "t": "Check whether the request stated the columns and scale, and switch to another AI platform if it did.",
    "ko": "요청에 열 구성과 등급 기준이 있었는지 점검하고, 있었다면 다른 AI 도구로 바꾸기"
   },
   {
    "t": "Accept that this task is not suited to Claude and go back to building the register by hand.",
    "ko": "Claude에 맞지 않는 일로 받아들이고 대장을 손으로 만드는 방식으로 돌아가기"
   }
  ],
  "explain": {
   "good": "결과가 약하고 원인을 아직 모르면 확인 비용이 낮은 원인부터 차례로 봄. 첫째는 요청이 다섯 요소를 갖췄는지이고, 한 줄짜리 요청이라 열 구성과 등급 기준이 빠졌을 가능성이 큼. 둘째는 대화 길이이고, 일주일 동안 여러 프로젝트를 다룬 채팅이라 과부하 가능성이 있음.",
   "wrongs": [
    "<b>C:</b> 같은 채팅을 두고 <b>모델부터</b> 바꿈. 요청 부족이나 대화 과부하가 원인이면 모델을 바꿔도 그대로이고, 진단 순서도 건너뜀.",
    "<b>D:</b> 요청을 점검한 다음 단계가 <b>다른 도구로 전환</b>임. 대화 길이와 기능 선택을 확인하기 전에 마지막 판정부터 내린 것임.",
    "<b>E:</b> 진단 순서의 마지막 판정을 맨 앞에 둔 것임. 한 번의 실망스러운 결과는 일이 맞지 않는다는 근거가 되지 못함."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "원인을 아직 모를 때 확인 비용이 가장 낮은 점검이 무엇인지 순서대로 떠올릴 것."
 },
 {
  "lvl": "기초",
  "ts": "5.4",
  "q": "Four recruiters share a Claude Project for writing job postings. One recruiter noticed that Claude began adding the required pay-range line to her drafts after she had corrected it several times in her own chats. She assumes the whole team is now covered. The Project's instructions say nothing about pay ranges, and a posting without the line cannot be published. What should she do to make sure every posting includes the line?",
  "ko": "채용 담당자 네 명이 채용 공고 작성용 Claude 프로젝트를 함께 씀. 한 담당자는 자기 대화에서 여러 번 고쳐 준 뒤로 Claude가 자기 초안에 필수 급여 범위 문구를 넣기 시작한 것을 알아챔. 담당자는 이제 팀 전체에 적용된다고 생각함. 프로젝트 지침에는 급여 범위에 관한 내용이 없고, 이 문구가 없는 공고는 게시할 수 없음. 모든 공고에 이 문구가 들어가게 하려면 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Add the pay-range requirement to her memory by telling Claude to remember it, so that it applies to every recruiter's chats.",
    "ko": "Claude에게 기억하라고 말해 급여 범위 요건을 본인 메모리에 넣고, 모든 채용 담당자의 대화에 적용되게 하기"
   },
   {
    "t": "Add the pay-range requirement to a team checklist, so every recruiter reminds Claude about it in each of their own chats.",
    "ko": "급여 범위 요건을 팀 점검표에 추가해 채용 담당자마다 자기 대화에서 Claude에게 매번 상기시키게 하기"
   },
   {
    "t": "Add the pay-range requirement to the Project's instructions, so that it applies to every recruiter's chats in this Project.",
    "ko": "급여 범위 요건을 프로젝트 지침에 추가해 이 프로젝트에서 모든 채용 담당자의 대화에 적용되게 하기",
    "ok": true
   },
   {
    "t": "Leave things as they are, since memory has clearly learned the requirement from her repeated corrections in the Project.",
    "ko": "프로젝트에서 여러 번 고쳐 준 것을 메모리가 분명히 익혔으므로 지금 그대로 두기"
   }
  ],
  "explain": {
   "good": "메모리가 패턴을 잡아냈더라도 메모리는 사용자별, 최선 노력 방식이라 매번, 그리고 동료의 대화에도 적용된다는 보장이 없음. 게시에 반드시 필요한 요건이므로 누구나 읽고 확인할 수 있는 지침에 의도적으로 적어 둠.",
   "wrongs": [
    "<b>A:</b> 요건 내용은 맞지만 <b>본인 메모리</b>에 둠. 메모리는 동료 세 명의 대화에 적용된다는 보장이 없음.",
    "<b>B:</b> 요건 내용은 맞지만 <b>점검표와 사람의 기억</b>에 맡김. 누군가 잊으면 문구가 빠진 공고가 다시 나옴.",
    "<b>D:</b> 메모리가 배웠다고 보고 기다림. 최선 노력 방식이라 본인 대화에서도 매번 적용된다는 보장이 없음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "메모리가 익힌 내용이 누구의 대화에, 얼마나 확실하게 적용되는지 생각할 것."
 },
 {
  "lvl": "실전",
  "ts": "5.4",
  "q": "A PR agency account lead received client feedback on a press release draft: \"Too long, and the news is buried.\" Her next prompt said only, \"Make it shorter and punchier.\" The new draft was shorter, but the main announcement, a new factory opening, still did not appear until the third paragraph. The client meeting is tomorrow. What should the account lead change in her next request?",
  "ko": "PR 대행사 어카운트 리드가 보도자료 초안에 대해 고객사로부터 \"너무 길고 핵심 소식이 묻혀 있다\"는 피드백을 받음. 리드의 다음 프롬프트는 \"더 짧고 강렬하게 써 줘\"뿐이었음. 새 초안은 짧아졌지만 핵심 발표인 새 공장 개소 소식은 여전히 세 번째 문단에야 나옴. 고객 미팅은 내일임. 리드는 다음 요청에서 무엇을 바꿔야 하는가?",
  "opts": [
   {
    "t": "Name the factory opening as the news the release must lead with, and ask again for a version that is much shorter and far punchier.",
    "ko": "새 공장 개소를 보도자료가 앞세울 소식으로 밝히고, 훨씬 더 짧고 강렬한 버전을 다시 요청하기"
   },
   {
    "t": "Name the factory opening as the news the release must lead with, require it in the first sentence, and set a word limit.",
    "ko": "새 공장 개소를 보도자료가 앞세울 소식으로 밝히고, 첫 문장에 넣도록 요구하고, 단어 수 상한을 정하기",
    "ok": true
   },
   {
    "t": "Ask again for a version half as long, require every sentence to be far punchier, and set a word limit for the whole release.",
    "ko": "절반 길이의 버전을 다시 요청하고, 모든 문장을 훨씬 더 강렬하게 쓰도록 요구하고, 전체 단어 수 상한을 정하기"
   },
   {
    "t": "Generate several new versions and send all of them to the client before tomorrow's meeting so the client can pick one.",
    "ko": "새 버전을 여러 개 만들어 내일 미팅 전에 모두 고객사에 보내 고르게 하기"
   }
  ],
  "explain": {
   "good": "\"짧게\"는 반영됐지만 \"묻혀 있다\"는 위치 문제는 지시가 없어 그대로임. 앞세울 소식을 밝히고 첫 문장이라는 위치와 단어 수 상한을 정하면 피드백의 두 부분이 모두 확인 가능한 조건이 됨.",
   "wrongs": [
    "<b>A:</b> 앞세울 소식을 밝힌 것은 맞지만 <b>위치 조건 없이 '더 강렬하게'</b>만 반복함. 소식이 다시 뒤에 나올 수 있음.",
    "<b>C:</b> 길이 조건은 있지만 <b>앞세울 소식과 위치</b>가 없음. 묻혀 있다는 피드백에 대응하지 못함.",
    "<b>D:</b> 여러 버전을 보내면 판단을 고객에게 넘기게 되고, 다음 회차에 남는 조정도 없음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "고객 피드백의 두 부분 가운데 어느 쪽이 아직 지시로 바뀌지 않았는지 볼 것."
 },
 {
  "ts": "4.3",
  "lvl": "기초",
  "q": "Diego, an event planner at a conference company, compares vendor quotes the same way every time: extract the prices, convert them to the same units, total each quote, rank them, flag missing items, and build a summary table. He types out these six steps in every request, and colleagues working in other Projects run the same comparison with slightly different steps. Where do these steps BEST belong?",
  "ko": "컨퍼런스 회사의 행사 기획자 디에고는 매번 같은 방식으로 업체 견적을 비교함. 가격 뽑기, 단위 맞추기, 견적별 합계, 순위 매기기, 빠진 항목 표시, 요약 표 만들기임. 요청할 때마다 이 여섯 단계를 직접 입력하고, 다른 프로젝트에서 일하는 동료들도 조금씩 다른 단계로 같은 비교를 함. 이 단계들을 두기에 가장 좋은 곳은 어디인가?",
  "opts": [
   {
    "t": "In a shared Skill that keeps the six steps in order and that colleagues can reuse across Projects.",
    "ko": "여섯 단계를 순서대로 담고 동료들이 여러 프로젝트에서 다시 쓸 수 있는 공유 스킬",
    "ok": true
   },
   {
    "t": "In a shared knowledge file that keeps a past comparison table that colleagues can imitate across Projects.",
    "ko": "동료들이 여러 프로젝트에서 따라 할 수 있도록 과거 비교표를 담은 공유 지식 파일"
   },
   {
    "t": "In his own Project's instructions, as one line that tells Claude to compare quotes in order across Projects.",
    "ko": "자기 프로젝트 지침에 견적을 순서대로 비교하라는 한 줄로 적어 여러 프로젝트에 쓰기"
   },
   {
    "t": "In a saved text note that keeps the six steps in order and that he pastes at the start of each request.",
    "ko": "여섯 단계를 순서대로 적어 두고 요청할 때마다 처음에 붙여넣는 저장된 메모"
   }
  ],
  "explain": {
   "good": "여섯 단계는 순서가 있는 절차라 스킬에 담는 것이 맞음. 스킬은 계정 단위라 여러 프로젝트에서 다시 쓸 수 있고, 공유하면 동료 사이의 단계 차이도 사라짐.",
   "wrongs": [
    "<b>B:</b> 과거 비교표는 <b>참고 자료</b>라 단계와 순서를 담지 못함. 결과를 흉내 내게 할 뿐 절차가 보존되지 않음.",
    "<b>C:</b> 절차를 <b>지침 한 줄</b>로 줄이면 단계가 사라짐. 프로젝트 지침은 그 프로젝트 안에서만 적용되어 다른 프로젝트의 동료에게는 적용되지 않음.",
    "<b>D:</b> 매번 붙여넣는 반복이 그대로 남고, 동료들의 단계 차이도 해결되지 않음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "여섯 단계가 규칙인지, 참고 자료인지, 순서가 있는 절차인지 볼 것."
 },
 {
  "ts": "4.3",
  "lvl": "실전",
  "multi": 2,
  "q": "An operations team at a food manufacturer says its monthly supplier scorecard \"takes forever,\" but no one can say where the time actually goes. The manager, Hannah, wants to use Claude to make the process faster without lowering its quality, and she wants to know later whether the changes really worked. Which TWO actions should the team take FIRST? (Select TWO.)",
  "ko": "식품 제조사 운영팀은 월간 공급업체 평가표 작업이 \"끝도 없이 걸린다\"고 하지만, 시간이 실제로 어디서 드는지는 아무도 모름. 매니저 한나는 품질을 낮추지 않고 Claude로 작업을 빠르게 하고 싶고, 나중에 변경이 정말 효과가 있었는지도 알고 싶어 함. 팀이 가장 먼저 해야 할 행동 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Walk through one full cycle and record every manual step along with how long each one takes.",
    "ko": "한 회차 전체를 실제로 돌며 손으로 하는 모든 단계와 각 단계에 걸리는 시간을 기록하기",
    "ok": true
   },
   {
    "t": "Move the whole scorecard process to the most capable model so that every step runs at higher quality.",
    "ko": "모든 단계가 더 높은 품질로 돌도록 평가표 작업 전체를 가장 강력한 모델로 옮기기"
   },
   {
    "t": "Agree on what to measure, such as time per cycle or correction rounds, before changing anything.",
    "ko": "무엇이든 바꾸기 전에 회차당 시간이나 수정 횟수처럼 무엇을 잴지 합의하기",
    "ok": true
   },
   {
    "t": "Walk through one full cycle and record only the slowest-feeling steps along with how long each one takes.",
    "ko": "한 회차를 돌되 가장 느리게 느껴지는 단계만 골라 각 단계에 걸리는 시간을 기록하기"
   },
   {
    "t": "Agree on what to measure, such as time per cycle or correction rounds, after the changes are already in place.",
    "ko": "변경을 이미 적용한 뒤에 회차당 시간이나 수정 횟수처럼 무엇을 잴지 합의하기"
   }
  ],
  "explain": {
   "good": "시간이 어디서 드는지 모를 때는 한 회차를 실제로 돌며 손으로 하는 단계와 시간을 모두 적는 개선 후보 목록부터 만듦. 효과를 나중에 판단하려면 무엇을 잴지 변경 전에 정해 두어야 비교할 기준선이 생김.",
   "wrongs": [
    "<b>B:</b> 어디서 시간이 드는지 모르는 상태에서 모델부터 바꿈. 마찰의 원인은 모델 등급과 관계없을 수 있음.",
    "<b>D:</b> 기록 범위가 <b>느낌상 느린 단계</b>뿐임. 감에 기댄 선택이라 실제로 시간이 드는 단계를 놓칠 수 있음.",
    "<b>E:</b> 지표를 정하는 시점이 <b>변경 뒤</b>임. 변경 전 기준선이 없어 효과를 비교할 수 없음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "기록 범위가 전체인지, 지표를 정하는 시점이 변경 전인지 볼 것."
 }
]));
