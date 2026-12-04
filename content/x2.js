/* D1 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "ts": "1.1",
  "lvl": "기초",
  "q": "A clinic office manager asks Claude to compare three appointment-reminder services using their pricing pages. The answer is accurate but arrives as five long paragraphs. She needs a side-by-side comparison she can paste into a slide for Monday's staff meeting, so she has to ask again for a different layout. Which addition to her original prompt would MOST likely have avoided that extra round?",
  "ko": "병원 사무장이 세 가지 예약 알림 서비스의 요금 페이지를 근거로 비교를 요청함. 답은 정확하지만 긴 문단 다섯 개로 나옴. 사무장은 월요일 직원 회의 슬라이드에 그대로 붙일 수 있도록 세 서비스를 바로 비교할 수 있는 자료가 필요해서, 다른 형태로 다시 요청해야 함. 이 추가 라운드를 가장 잘 막았을 처음 프롬프트의 추가 문장은 무엇인가?",
  "opts": [
   {
    "t": "A table with one column per service and rows for price and setup effort, so it can go straight onto the slide.",
    "ko": "서비스별 열과 가격, 설정 부담 행으로 된 표로 받아 슬라이드에 바로 붙이게 하는 문장",
    "ok": true
   },
   {
    "t": "A limit of 150 words for the answer, with prices and setup effort per service, so it can go straight onto the slide.",
    "ko": "서비스별 가격과 설정 부담을 담아 답을 150단어 이내로 줄여 슬라이드에 바로 붙이게 하는 문장"
   },
   {
    "t": "A role as a clinic technology consultant who reports price and setup effort per service, so it can go straight onto the slide.",
    "ko": "서비스별 가격과 설정 부담을 보고하는 병원 IT 컨설턴트 역할을 맡겨 슬라이드에 바로 붙이게 하는 문장"
   },
   {
    "t": "More background on the clinic's patient numbers and staff size, so the comparison can go straight onto the slide.",
    "ko": "병원의 환자 수와 직원 규모 같은 배경을 더해 비교 결과를 슬라이드에 바로 붙이게 하는 문장"
   }
  ],
  "explain": {
   "good": "답의 내용은 정확했고 문제는 결과의 형태였음. 슬라이드에 붙일 서비스별 비교가 필요하다면 처음부터 출력 형식을 표로 정해야 \"표로 다시 정리해 줘\" 같은 수정 요청이 한 번 줄어듦.",
   "wrongs": [
    "<b>B:</b> 더한 요소가 <b>길이 제약</b>임. 짧아져도 문단 형태 그대로라 세 서비스를 바로 비교하기 어려움.",
    "<b>C:</b> 더한 요소가 <b>역할</b>임. 역할은 결과의 형태를 정하지 않아 여전히 문단으로 나올 수 있음.",
    "<b>D:</b> 내용은 이미 정확했으므로 배경을 더해도 형태 문제는 그대로임."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "답에서 틀린 것이 내용인지 형태인지 먼저 구분하고, 그 부분을 정하는 요소를 찾을 것."
 },
 {
  "ts": "1.1",
  "lvl": "실전",
  "q": "A project manager asks Claude to draft a steering committee update on \"the key decisions from the last two weeks.\" The draft lists plausible decisions, but two of them were never made. The real decisions are recorded in meeting notes stored in a shared drive that is not connected to Claude, and the update goes to senior leaders on Friday. What is the MOST appropriate next step?",
  "ko": "프로젝트 매니저가 \"지난 2주간의 주요 결정 사항\"을 담은 운영위원회 보고 초안을 Claude에게 요청함. 초안에는 그럴듯한 결정 사항이 나열됐지만 그중 두 개는 실제로 내린 적이 없는 결정임. 실제 결정은 Claude와 연결되지 않은 공유 드라이브의 회의록에 있고, 보고는 금요일에 경영진에게 나감. 가장 적절한 다음 조치는 무엇인가?",
  "opts": [
   {
    "t": "Attach the meeting notes, or connect the drive through an approved connector, and ask for an update based only on them.",
    "ko": "회의록을 첨부하거나 승인된 커넥터로 드라이브를 연결하고, 그 회의록만 근거로 보고서를 요청하기",
    "ok": true
   },
   {
    "t": "Tell Claude the notes are in the shared drive, and ask for an update based only on what the drive contains.",
    "ko": "회의록이 공유 드라이브에 있다고 Claude에게 알려 주고, 드라이브 내용만 근거로 보고서를 요청하기"
   },
   {
    "t": "Attach the meeting notes, or connect the drive through an approved connector, and ask Claude to add decisions it expects were made.",
    "ko": "회의록을 첨부하거나 승인된 커넥터로 드라이브를 연결하고, 내렸을 법한 결정도 Claude가 추가하게 하기"
   },
   {
    "t": "Delete the two incorrect decisions from the draft and send the rest, since the remaining items look reasonable.",
    "ko": "초안에서 틀린 결정 두 개만 지우고, 나머지는 그럴듯해 보이니 그대로 보내기"
   }
  ],
  "explain": {
   "good": "Claude는 연결되지 않은 드라이브의 회의록을 볼 수 없어서 결정 사항을 지어냈음. 회의록을 첨부하거나 승인된 커넥터로 연결해 실제 자료를 주고, 그 자료만 근거로 쓰라고 범위를 정해야 함.",
   "wrongs": [
    "<b>B:</b> 위치만 알려 주고 <b>자료를 연결하지 않음</b>. 연결되지 않은 드라이브는 Claude가 열어 볼 수 없어 다시 추측하게 됨.",
    "<b>C:</b> 자료는 연결했지만 <b>회의록 밖의 결정을 추측해 더하라</b>고 함. 지어낸 결정이 다시 들어갈 수 있음.",
    "<b>D:</b> 나머지 항목도 같은 방식으로 만들어져 회의록과 맞는다는 보장이 없음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "Claude가 실제 결정 사항을 볼 수 있는 상태였는지, 그 상태를 바꾸는 방법이 무엇인지 볼 것."
 },
 {
  "ts": "1.2",
  "lvl": "기초",
  "q": "A customer support lead wants Claude to help rebuild the team's library of saved replies. She has exported 300 recent tickets and wants new replies for the most common issues. Her manager will ask why each reply was chosen and how often each issue actually comes up. Which approach is MOST likely to produce replies she can trust and explain to her manager?",
  "ko": "고객 지원 리드가 팀의 저장된 답변 모음을 Claude와 새로 만들려 함. 최근 문의 300건을 내보내 두었고, 가장 흔한 문제에 대한 새 답변이 필요함. 매니저는 답변마다 왜 그 문제를 골랐는지, 실제로 얼마나 자주 나오는지 물을 예정임. 믿을 수 있고 매니저에게 설명할 수 있는 답변을 얻을 가능성이 가장 높은 방법은 무엇인가?",
  "opts": [
   {
    "t": "Have Claude group the tickets into issue types with counts, review that grouping herself, then draft replies for the top types.",
    "ko": "Claude에게 문의를 문제 유형별로 묶고 건수를 세게 한 뒤, 리드가 그 분류를 직접 확인하고 상위 유형의 답변을 쓰게 하기",
    "ok": true
   },
   {
    "t": "Have Claude group the tickets into issue types with counts and draft replies for the top types at once, then review both.",
    "ko": "Claude에게 문의를 문제 유형별로 묶고 건수를 세면서 상위 유형의 답변까지 한 번에 쓰게 한 뒤, 둘 다 확인하기"
   },
   {
    "t": "Have Claude draft replies for the issues it thinks are common, then group the tickets into issue types to show the counts.",
    "ko": "Claude가 흔하다고 생각하는 문제의 답변부터 쓰게 한 뒤, 문의를 유형별로 묶어 건수를 보여 주게 하기"
   },
   {
    "t": "Split the tickets into six batches and ask for replies in a separate conversation for each batch of fifty tickets.",
    "ko": "문의를 50건씩 여섯 묶음으로 나누고, 묶음마다 별도 대화에서 답변을 요청하기"
   }
  ],
  "explain": {
   "good": "어떤 문제가 흔한지가 이후 모든 답변의 근거이므로 유형 분류와 건수를 먼저 받고 사람이 확인해야 함. 분류가 틀렸다면 답변을 쓰기 전에 바로잡을 수 있고, 매니저에게 단계별 근거도 보여 줄 수 있음.",
   "wrongs": [
    "<b>B:</b> 분류를 확인하는 시점이 <b>답변까지 다 쓴 뒤</b>임. 분류가 틀렸다면 답변도 함께 다시 써야 함.",
    "<b>C:</b> 순서가 거꾸로임. <b>답변을 먼저</b> 정하고 건수를 나중에 보이면 근거가 이미 정한 결론에 맞춰짐.",
    "<b>D:</b> 묶음마다 따로 분류하면 공통 기준이 없어 어느 문제가 전체에서 흔한지 비교할 수 없음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "매니저의 두 질문에 답하려면 어떤 중간 결과를 언제 확인해야 하는지 생각할 것."
 },
 {
  "ts": "1.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Mei, a procurement specialist, has worked through a supplier evaluation with Claude in one long conversation: requirements, approved scoring criteria, scores for nine suppliers, and trade-offs. While drafting the final recommendation, Claude starts ignoring two criteria that were approved early on, and restating them once did not help. The recommendation goes to the buying committee next week. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "구매 담당자 메이는 한 긴 대화에서 Claude와 공급업체 평가를 진행해 옴. 요구 사항, 승인된 평가 기준, 공급업체 아홉 곳의 점수, 장단점 비교까지 마침. 최종 추천을 쓰는 중에 Claude가 초반에 승인한 기준 두 개를 무시하기 시작했고, 한 번 다시 적어 줬지만 나아지지 않음. 추천안은 다음 주 구매위원회에 올라감. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Ask Claude to summarize the approved criteria, scores, and open questions, then continue in a new conversation.",
    "ko": "승인된 기준, 점수, 남은 질문을 Claude에게 요약받고 새 대화에서 이어 가기",
    "ok": true
   },
   {
    "t": "Check the final recommendation against the approved criteria and scores herself before it goes to the committee.",
    "ko": "위원회에 올리기 전에 최종 추천을 승인된 기준과 점수에 메이가 직접 대조하기",
    "ok": true
   },
   {
    "t": "Ask Claude to summarize the approved criteria, scores, and open questions, then continue in this same conversation.",
    "ko": "승인된 기준, 점수, 남은 질문을 Claude에게 요약받고 같은 대화에서 계속하기"
   },
   {
    "t": "Ask Claude to check the final recommendation against the approved criteria and scores before it goes to the committee.",
    "ko": "위원회에 올리기 전에 최종 추천을 승인된 기준과 점수에 대조해 달라고 Claude에게 요청하기"
   },
   {
    "t": "Restart the whole evaluation from the requirements step in a new conversation, without carrying anything forward.",
    "ko": "아무것도 가져가지 않고 새 대화에서 요구 사항 단계부터 평가 전체를 다시 시작하기"
   }
  ],
  "explain": {
   "good": "초반에 승인한 기준을 후반에 놓치고 다시 적어도 나아지지 않는 것은 긴 대화로 초반 지시가 약해진 컨텍스트 과부하 증상임. 확인을 마친 기준과 점수를 요약해 새 대화로 가져가야 함. 또 대화 후반에 만든 추천은 기준을 빠뜨렸을 수 있으므로 위원회에 올리기 전에 사람이 승인된 기준과 점수에 대조해야 함.",
   "wrongs": [
    "<b>C:</b> 요약은 받지만 이어 가는 곳이 <b>같은 대화</b>임. 이미 긴 대화가 더 길어져 기준이 다시 약해짐.",
    "<b>D:</b> 대조하는 주체가 <b>Claude 자신</b>임. 기준을 놓치고 있는 대화에서 Claude에게 확인을 맡기면 독립된 확인이 되지 않음.",
    "<b>E:</b> 이미 승인한 기준과 점수까지 버리는 선택임. 확인을 마친 중간 결과는 새 대화로 가져가면 됨."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "문제가 언제부터 생겼는지, 위원회에 올리기 전 확인을 누가 해야 하는지 나눠 볼 것."
 },
 {
  "ts": "1.3",
  "lvl": "기초",
  "q": "A volunteer coordinator at a food bank asks Claude for a recruitment post. She feels the draft is \"off\" and replies, \"Make it better.\" The new version is almost identical. Looking closer, she realizes the post never mentions that volunteers can sign up for two-hour weekend shifts, which is the main selling point. Apart from that, the dates, contact details, and tone are right. What should she do NEXT?",
  "ko": "푸드뱅크의 자원봉사 코디네이터가 Claude에게 모집 글을 요청함. 초안이 \"뭔가 아쉽다\"고 느껴서 \"더 잘 써 줘\"라고 답했지만 새 버전은 거의 똑같음. 다시 살펴보니 가장 큰 장점인 주말 2시간 근무 신청이 가능하다는 내용이 글에 전혀 없음. 그 밖에 날짜, 연락처, 어조는 맞음. 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Tell Claude to open the post with the two-hour weekend shift option and keep the rest of the post as it is.",
    "ko": "주말 2시간 근무 선택지로 글을 시작하고 나머지는 그대로 두라고 Claude에게 말하기",
    "ok": true
   },
   {
    "t": "Tell Claude to open the post with a stronger, more inspiring hook and keep the rest of the post as it is.",
    "ko": "더 강하고 감동적인 첫 문장으로 글을 시작하고 나머지는 그대로 두라고 Claude에게 말하기"
   },
   {
    "t": "Tell Claude to rewrite the whole post around the two-hour weekend shift option, starting from a blank page.",
    "ko": "주말 2시간 근무 선택지를 중심으로 글 전체를 처음부터 다시 쓰라고 Claude에게 말하기"
   },
   {
    "t": "Ask Claude to produce five very different versions and pick whichever one feels the least off to her.",
    "ko": "Claude에게 아주 다른 버전 다섯 개를 받아 가장 덜 아쉬운 것을 고르기"
   }
  ],
  "explain": {
   "good": "\"더 잘 써 줘\"는 무엇을 바꿀지 정하지 않아 결과가 거의 같았음. 아쉬움의 원인이 핵심 정보 누락이라는 것을 찾았으므로, 무엇을 어디에 넣고 무엇을 유지할지 구체적으로 말하면 됨. 날짜, 연락처, 어조는 맞으므로 그대로 둠.",
   "wrongs": [
    "<b>B:</b> 넣을 내용이 <b>\"더 감동적인 첫 문장\"</b>이라는 막연한 요구임. 빠진 핵심 정보는 여전히 들어가지 않음.",
    "<b>C:</b> 고치는 범위가 <b>글 전체</b>임. 이미 맞은 날짜, 연락처, 어조까지 다시 만들어 틀릴 수 있음.",
    "<b>D:</b> 빠진 정보가 원인이면 다섯 버전 모두 같은 약점을 가짐."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "아쉬움의 원인을 찾은 지금, 무엇을 바꾸고 무엇을 그대로 둘지 구분할 것."
 },
 {
  "ts": "1.3",
  "lvl": "실전",
  "q": "Each month, a finance coordinator asks Claude in the team's Project to summarize department expenses. Every month the first draft includes internal test accounts and shows amounts in won instead of thousands of won, and she fixes both with follow-up messages. The fixes always work on the second try. A colleague will take over the report next quarter. What is the BEST way to handle these two fixes?",
  "ko": "재무 코디네이터가 매달 팀 프로젝트에서 Claude에게 부서별 비용 요약을 요청함. 매달 첫 초안에는 내부 테스트 계정이 포함되고 금액이 천 원 단위 대신 원 단위로 나와서, 후속 메시지로 두 가지를 고침. 두 번째 시도에서는 항상 제대로 나옴. 다음 분기에는 동료가 이 보고서를 넘겨받음. 이 두 수정을 다루는 가장 좋은 방법은 무엇인가?",
  "opts": [
   {
    "t": "Add both rules to the Project instructions so that every future summary starts with them already applied.",
    "ko": "앞으로의 모든 요약에 처음부터 적용되도록 두 규칙을 프로젝트 지침에 넣기",
    "ok": true
   },
   {
    "t": "Add both rules to this month's first message so that this summary starts with them already applied.",
    "ko": "이번 요약에 처음부터 적용되도록 두 규칙을 이번 달 첫 메시지에 넣기"
   },
   {
    "t": "Add both rules to a handover note so that the colleague sends them as follow-up messages every month.",
    "ko": "동료가 매달 후속 메시지로 보낼 수 있도록 두 규칙을 인수인계 메모에 적기"
   },
   {
    "t": "Switch the Project to a more capable model so that it learns to exclude test accounts without being told.",
    "ko": "말하지 않아도 테스트 계정을 빼도록 프로젝트를 더 역량 높은 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "매달 같은 수정을 반복한다면 그 수정은 대화 대신 설정에 두어야 함. 프로젝트 지침에 두 규칙을 넣으면 첫 초안부터 반영되고, 업무를 넘겨받는 동료도 같은 결과를 얻음.",
   "wrongs": [
    "<b>B:</b> 적용 범위가 <b>이번 달 요청</b>뿐임. 다음 달에도 같은 규칙을 다시 적어야 하고 동료에게는 전달되지 않음.",
    "<b>C:</b> 규칙을 지키는 방법이 <b>사람의 기억과 매달의 후속 메시지</b>임. 한 번이라도 잊으면 테스트 계정이 포함된 보고서가 나감.",
    "<b>D:</b> 테스트 계정 제외와 천 원 단위는 조직의 규칙이라 알려 주지 않으면 어느 모델도 알 수 없음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "같은 수정이 얼마나 자주 반복되는지, 그 수정을 누가 계속 기억해야 하는지 볼 것."
 },
 {
  "ts": "1.2",
  "lvl": "기초",
  "multi": 2,
  "q": "Ana, a university career center coordinator, wants Claude to draft an email inviting alumni to mentor current students for one semester. She wants a usable draft on the first try, but she does not want to write the email herself or spend time on wording. The email goes to graduates from the last ten years who have never mentored before. Which TWO things should her prompt specify MOST clearly? (Select TWO.)",
  "ko": "대학 진로센터 코디네이터 아나는 졸업생에게 한 학기 동안 재학생 멘토가 되어 달라고 요청하는 이메일 초안을 Claude에게 맡기려 함. 첫 시도에 바로 쓸 수 있는 초안을 원하지만, 이메일을 직접 쓰거나 문장을 고르는 데 시간을 쓰고 싶지는 않음. 이메일은 멘토 경험이 없는 최근 10년 졸업생에게 나감. 프롬프트에서 가장 분명하게 정해야 할 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Who the readers are and what relationship they have with the career center.",
    "ko": "독자가 누구이고 진로센터와 어떤 관계인지",
    "ok": true
   },
   {
    "t": "The tone to use and the structure, such as length and the order of key details.",
    "ko": "사용할 어조와 구성(길이, 핵심 정보 순서 등)",
    "ok": true
   },
   {
    "t": "Who the readers are and what relationship they have, plus the exact wording of each sentence.",
    "ko": "독자가 누구이고 어떤 관계인지에 더해 문장마다 정확한 표현"
   },
   {
    "t": "The tone to use and the structure, such as length, plus an external source for each statement.",
    "ko": "사용할 어조와 구성(길이 등)에 더해 문장마다 외부 출처"
   },
   {
    "t": "As few constraints as possible, so Claude can explore many directions freely.",
    "ko": "Claude가 여러 방향을 자유롭게 시도하도록 조건을 최대한 적게"
   }
  ],
  "explain": {
   "good": "초안 작성은 독자, 어조, 형식은 작성자가 정하고 단어 선택과 문장은 Claude에게 맡기는 작업임. 독자와 관계를 밝히면 내용이 맞춰지고, 어조와 구성을 정하면 큰 수정 없이 쓸 수 있는 형태가 나옴.",
   "wrongs": [
    "<b>C:</b> 독자 정보에 더해 <b>문장마다 정확한 표현</b>까지 정함. 아나가 피하려던 직접 쓰기와 다를 바 없어짐.",
    "<b>D:</b> 어조와 구성에 더해 <b>문장마다 외부 출처</b>를 요구함. 초대 이메일에는 맞지 않는 조사용 조건임.",
    "<b>E:</b> 자유도를 최대로 여는 방식은 브레인스토밍에 맞음. 초안 작성은 독자와 형태가 정해져야 바로 쓸 수 있음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "초안 작성에서 작성자가 정할 부분과 Claude에게 맡길 부분을 나눠 볼 것."
 },
 {
  "ts": "1.2",
  "lvl": "실전",
  "q": "A product marketing manager ran a loose brainstorm with Claude and now has 40 varied tagline ideas for a budgeting app. She needs three to test with customers next week. The brand voice is friendly and plain, the target users are young renters, and the legal team bans any claim about guaranteed savings. None of this was in the brainstorm prompt. What is the BEST next prompt?",
  "ko": "제품 마케팅 매니저가 Claude와 느슨한 브레인스토밍을 해서 가계부 앱 슬로건 아이디어 40개를 다양하게 얻음. 다음 주 고객 테스트에 쓸 세 개가 필요함. 브랜드 어조는 친근하고 쉬운 말이고, 대상은 젊은 세입자이며, 법무팀은 절약을 보장한다는 표현을 금지함. 브레인스토밍 프롬프트에는 이 내용이 하나도 없었음. 가장 좋은 다음 프롬프트는 무엇인가?",
  "opts": [
   {
    "t": "Give the brand voice, target users, and savings-claim ban, and ask for a shortlist of three with reasons.",
    "ko": "브랜드 어조, 대상, 절약 보장 표현 금지를 알려 주고, 40개 중 세 개를 이유와 함께 고르게 하기",
    "ok": true
   },
   {
    "t": "Give the brand voice, target users, and savings-claim ban, and ask for forty new ideas that follow them.",
    "ko": "브랜드 어조, 대상, 절약 보장 표현 금지를 알려 주고, 이를 따르는 새 아이디어 40개를 요청하기"
   },
   {
    "t": "Give no new criteria, and ask Claude to shortlist the three strongest of the forty with reasons.",
    "ko": "새 기준 없이 40개 중 가장 좋은 세 개를 이유와 함께 고르게 하기"
   },
   {
    "t": "Restart the brainstorm with every requirement included from the beginning so that only usable ideas come out.",
    "ko": "처음부터 모든 조건을 넣어 브레인스토밍을 다시 시작해 쓸 수 있는 아이디어만 나오게 하기"
   }
  ],
  "explain": {
   "good": "폭넓은 후보 40개를 이미 얻었으므로 다음 라운드는 기준을 주고 좁히는 단계임. 브랜드 어조, 대상, 법무팀의 금지 조건을 이때 주고 이유와 함께 세 개를 고르게 하면 고객 테스트에 쓸 후보가 나오고 선택 근거도 확인할 수 있음.",
   "wrongs": [
    "<b>B:</b> 기준은 주었지만 다음 단계가 <b>새 아이디어 40개</b>임. 좁혀야 할 시점에 후보를 다시 늘림.",
    "<b>C:</b> 좁히는 단계는 맞지만 <b>기준 없이</b> 고르게 함. Claude는 브랜드 어조와 법무팀 금지 조건을 모른 채 고름.",
    "<b>D:</b> 이미 얻은 다양한 후보를 버리고, 조건을 모두 넣어 아이디어 폭까지 좁히는 방식임."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "브레인스토밍이 끝난 지금이 후보를 넓힐 단계인지 좁힐 단계인지, 좁힐 때 무엇이 필요한지 볼 것."
 }
]));
