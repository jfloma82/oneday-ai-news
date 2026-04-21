/* ============================================================
   Detail data — article bodies, tool configs, event rsvp, etc.
   ============================================================ */

// Article bodies — HERO + BRIEF become readable articles
const ARTICLE_BODIES = {
  ko: {
    'today-2026-04-20': {
      lead: '매일 쓰는 AI 도구가 느리게 느껴진다면, 프롬프트 대신 워크플로우를 먼저 바꿔야 할 때. 사내 디자이너 7인이 말하는 루틴을 모았습니다.',
      paragraphs: [
        '“AI가 빠르면 디자이너도 빨라질 것이다”라는 말은 반만 맞는다. 우리가 한 달간 사내 디자이너 7인의 하루를 관찰하면서 내린 결론은 이렇다. 생산성 차이를 만드는 건 툴이 아니라, 툴을 언제 어떤 순서로 꺼내는가 하는 습관이었다.',
        '브랜드 스튜디오의 최예진 님은 모든 프로젝트를 “질문 10개 적기”로 시작한다. AI에게 곧바로 시안을 요청하는 대신, 자신이 답해야 할 질문부터 리스트로 만든다. 이 단계가 끝나야 AI를 부른다. “AI는 제가 명확해진 만큼만 도움을 줘요. 흐릿한 질문엔 흐릿한 답을 줄 뿐이거든요.”',
        'AI Product의 박지후 님은 프롬프트를 저장하지 않는다. 대신 “작업 회고”를 매주 금요일에 한 문단으로 남긴다. 한 달이 쌓이면 그게 자기만의 프롬프트 라이브러리가 된다고 말한다. 누가 준 템플릿보다, 내가 실제로 막혔던 순간의 언어가 훨씬 잘 작동한다.',
        '다음 프론트 팀의 이서연 님은 “도구를 바꾸기 전에 일하는 시간대를 바꾸자”고 말한다. 오전엔 글쓰기, 오후엔 AI로 정리, 저녁엔 리뷰. 이 리듬이 자리 잡으니, 도구는 뭐든 상관없어졌다고.',
        '습관은 의외로 이식하기 쉽다. 이번 주엔 단 하나만 골라 바꿔보자. 프롬프트 저장을 멈추기. 작업 시작 전 질문 10개 적기. AI 요청을 오후 2시 이후로 미루기. 무엇이든, 7일간 일관되게.',
      ],
      quote: '“AI는 제가 명확해진 만큼만 도움을 줘요. 흐릿한 질문엔 흐릿한 답을 줄 뿐이거든요.”',
      quoteBy: '최예진 · Brand Studio',
    },
    'brief-01-0': {
      lead: 'Claude 4.5 Haiku가 200K 토큰 구간에서 평균 응답 시간을 20% 단축했다. 사내 요약 봇 v2는 이번 주부터 이 모델로 전환된다.',
      paragraphs: [
        'Anthropic이 4월 셋째주에 공개한 Claude 4.5 Haiku 업데이트는 긴 문서 처리에 초점이 맞춰져 있다. 회의록, PR 전체 diff, 장시간 인터뷰 녹취를 한 번에 넣어도 끊김 없이 작동한다.',
        '사내 요약 봇 v2는 이 모델 전환으로 평균 15~20% 빠른 응답을 제공한다. 특히 슬랙 스레드 전체를 인용해서 요약해달라고 할 때 체감 차이가 크다.',
        '주의점: 응답이 빨라진 만큼 한 번에 던지는 요청량을 늘리고 싶어진다. 여전히 “구조화된 질문”이 비용·품질 모두에서 이득이다.',
      ],
    },
    'brief-02-1': {
      lead: 'Figma Make가 컴포넌트 단위 자동 변환을 지원한다. 프레임을 드롭하면 토큰 매핑까지 자동으로 붙는다.',
      paragraphs: [
        '기존엔 페이지 단위로만 변환할 수 있어서, 사내 디자인 시스템과의 충돌이 잦았다. 이번 업데이트로 컴포넌트 단위 제어가 가능해지면서, 토큰 충돌을 사전에 잡을 수 있다.',
        '특히 반복되는 카드, 버튼, 인풋은 팀 DS에 이미 등록된 이름을 감지해서 그대로 매핑한다.',
      ],
    },
    'brief-03-2': {
      lead: '사내 Slack 요약 봇 v2가 출시됐다. 스레드 북마크, 커스텀 요약 프롬프트, 팀별 톤 프리셋을 지원한다.',
      paragraphs: [
        'v1에서 가장 많이 나온 피드백 — “요약 톤이 너무 건조하다” — 을 반영해 팀 프리셋이 추가됐다. 디자인팀은 “캐주얼”, 엔지니어링팀은 “액션 아이템 우선” 등으로 고를 수 있다.',
        '스레드 북마크 기능은 요약한 결과를 개인 공간에 저장해두었다가 회고·KPT 때 다시 꺼내쓸 수 있게 한다.',
      ],
    },
    'brief-04-3': {
      lead: 'GPT 기반 코드리뷰를 전사 적용한 지 한 분기가 지났다. 평균 PR 리뷰 시간이 40% 줄었고, 사람이 놓치던 타입 실수도 잡아낸다.',
      paragraphs: [
        '여전히 핵심 리뷰는 사람이 한다. AI는 “이미 알려진 패턴 위반, 타입 불일치, 테스트 커버리지 빈틈”을 먼저 걸러준다.',
        '다만 AI 리뷰에 익숙해지면서 사람이 “한 번 더 보는” 습관이 흐려진다는 지적도 있다. 팀 내 시니어가 월 1회 블라인드 리뷰로 감각을 유지하는 중이다.',
      ],
    },
  },
  en: {
    'today-2026-04-20': {
      lead: "If the AI tool you use every day feels slow, it might be the workflow — not the prompt. Seven in-house designers share their rituals.",
      paragraphs: [
        '"If AI is fast, designers will be fast" is only half true. After shadowing seven designers for a month, our takeaway: the productivity gap comes from habits — when and in what order you reach for your tools — not the tools themselves.',
        "Brand Studio's Yejin Choi opens every project by listing 10 questions she needs to answer. Only then does she bring AI in. \"AI helps me in proportion to how clear I am. Fuzzy questions get fuzzy answers.\"",
        "Jihu Park in AI Product doesn't save prompts. Instead, he writes a one-paragraph retro every Friday. Over a month, that becomes a personal prompt library. The language from moments you actually got stuck beats any template.",
        "Seoyeon Lee on Daum Frontend says change your time blocks before your tools. Writing in the morning, AI-assisted cleanup in the afternoon, review in the evening. Once the rhythm clicks, the tool doesn't matter.",
        "Habits transplant easily. Pick one this week: stop saving prompts, list 10 questions before you start, push AI calls after 2pm. Anything — but do it consistently for 7 days.",
      ],
      quote: '"AI helps me in proportion to how clear I am. Fuzzy questions get fuzzy answers."',
      quoteBy: 'Yejin Choi · Brand Studio',
    },
    'brief-01-0': {
      lead: 'Claude 4.5 Haiku cuts average response time by 20% in the 200K-token range. The internal summary bot v2 is switching over this week.',
      paragraphs: [
        "Anthropic's April update focuses on long document handling. Meeting notes, full PR diffs, and long interview transcripts can go in as a single turn without stalling.",
        'Our summary bot v2 sees 15–20% faster responses after the switch — especially noticeable when summarizing an entire Slack thread.',
        "Watch out: faster responses tempt you to throw bigger requests at once. Structured questions still win on both cost and quality.",
      ],
    },
    'brief-02-1': {
      lead: 'Figma Make adds component-level conversion. Drop a frame and token mapping attaches automatically.',
      paragraphs: [
        'Previously, only page-level conversion was available, leading to frequent token conflicts with our internal DS. This update lets you control at the component level.',
        'Recurring cards, buttons, and inputs are now matched by name against your team DS and mapped automatically.',
      ],
    },
    'brief-03-2': {
      lead: 'Internal Slack summary bot v2 is out. Thread bookmarks, custom summary prompts, team tone presets.',
      paragraphs: [
        'The biggest v1 feedback — "summary tone is too dry" — led to team presets. Design uses "casual", Engineering uses "action items first".',
        'Thread bookmarks keep summaries in your personal workspace for retros and KPT.',
      ],
    },
    'brief-04-3': {
      lead: "A quarter in, GPT code review cut average PR review time by 40% and caught type errors humans missed.",
      paragraphs: [
        "Core review is still human. AI filters out 'already-known pattern violations, type mismatches, test coverage gaps' first.",
        'One caveat: as people get used to AI review, the habit of "taking another look" fades. Seniors keep a monthly blind review to stay sharp.',
      ],
    },
  },
};

// Reference detail bodies
const REF_BODIES = {
  ko: {
    summary: (r) => `${r.src}에서 소개한 ${r.tag} 케이스. ${r.title}`,
    notes: (r) => [
      '사내 디자이너가 이 글을 북마크한 이유를 요약합니다.',
      '우리 프로덕트에 적용할 때 체크할 포인트 3가지를 메모에 남겨주세요.',
    ],
  },
  en: {
    summary: (r) => `A ${r.tag} case from ${r.src}. ${r.title}`,
    notes: (r) => [
      'Why the in-house designer bookmarked this.',
      'Three things to check when applying to your own product.',
    ],
  },
};

// Tool configs — for the playground runner
const TOOL_CONFIGS = {
  ko: {
    'tool-0-brief-deck': {
      inputLabel: '브리프 또는 문서 요약',
      inputPh: '예) 사내 온보딩 개선 — 사용자 인터뷰 5건, 핵심 이슈는 첫 주 이탈률...',
      placeholder: '브리프를 붙여넣으세요',
      systemPrompt: '당신은 시니어 프로덕트 디자이너이자 프레젠테이션 코치입니다. 주어진 브리프를 10장짜리 덱 초안으로 바꾸세요. 각 슬라이드는 번호, 제목(한 줄), 불릿 2~3개로 구성하세요.',
      samples: [
        '사내 온보딩 개선 — 사용자 인터뷰 5건, 핵심 이슈는 첫 주 이탈률 38%. 조사 방법은 원격 + 대면 혼합, 인사이트 3가지: 알림 과부하, 가치 전달 지연, 가이드 부족.',
        'Claude 4.5 도입 제안 — Q2부터 엔지니어링 코드리뷰와 디자인 리서치 요약에 도입. 예상 절감: 월 120시간. 위험요소: 학습곡선과 프롬프트 표준.',
      ],
    },
    'tool-1-카피라이터': {
      inputLabel: '문맥과 제약',
      inputPh: '예) 버튼: "지금 시작하기" — 톤: 차분, 최대 8자...',
      placeholder: '무엇을 쓸까요? 문맥과 제약을 알려주세요',
      systemPrompt: '당신은 한국어 UX 카피라이터입니다. 문맥과 제약에 맞춰 3가지 버전을 제안하세요. 각 버전마다 톤(차분/단호/친근)을 명시하세요.',
      samples: [
        '버튼 문구 — "구독 신청" — 친근한 톤, 최대 8자 — B2B 앱, 주 사용자는 디자이너',
        '에러 메시지 — 파일 업로드 실패 — 사과하지 말고 다음 행동을 안내하는 톤',
      ],
    },
    'tool-5-리서치-요약기': {
      inputLabel: '인터뷰 녹취 또는 노트',
      inputPh: '인터뷰 텍스트를 붙여넣으세요…',
      placeholder: '녹취 전문을 붙여넣으세요',
      systemPrompt: '당신은 UX 리서처입니다. 주어진 인터뷰에서 (1) 핵심 인용 3개, (2) 페인 포인트 태그, (3) 실행 가능한 인사이트 2개를 뽑아내세요.',
      samples: [
        'Q: 새 홈 피드 어떠세요? A: 솔직히 처음엔 좀 혼란스러웠어요. 뭘 봐야 할지 모르겠고, 근데 며칠 쓰다 보니 AI 요약 카드가 제일 유용했어요. Q: 아쉬운 점은? A: 알림이 너무 많아요. 중요한 거랑 그냥 업데이트가 섞여 있어서...',
      ],
    },
  },
  en: {
    'tool-0-brief-deck': {
      inputLabel: 'Brief or doc summary',
      inputPh: 'e.g. Internal onboarding revamp — 5 user interviews, first-week drop-off 38%...',
      placeholder: 'Paste your brief',
      systemPrompt: 'You are a senior product designer and presentation coach. Turn the given brief into a 10-slide draft. Each slide: number, one-line title, 2–3 bullets.',
      samples: [
        'Internal onboarding — 5 interviews, 38% drop-off first week. Mixed remote+in-person. Insights: notification overload, delayed value delivery, weak guidance.',
      ],
    },
    'tool-1-copy-writer': {
      inputLabel: 'Context and constraints',
      inputPh: 'e.g. Button: "Start now" — tone: calm, max 8 chars...',
      placeholder: 'What should we write? Give context + constraints',
      systemPrompt: 'You are a UX copywriter. Propose 3 versions matching the context and constraints. Label each version with tone (calm/bold/warm).',
      samples: [
        'Button copy — "Subscribe" — warm tone, max 10 chars — B2B app, primary users are designers',
      ],
    },
    'tool-5-research-summarizer': {
      inputLabel: 'Interview transcript or notes',
      inputPh: 'Paste the interview text…',
      placeholder: 'Paste the full transcript',
      systemPrompt: 'You are a UX researcher. Extract from the given interview: (1) 3 core quotes, (2) pain point tags, (3) 2 actionable insights.',
      samples: [
        'Q: How is the new home feed? A: Honestly a bit confusing at first. But after a few days the AI summary cards became the most useful part...',
      ],
    },
  },
};

// Event detail bodies
const EVENT_BODIES = {
  ko: {
    'event-0': {
      abstract: '에이전트 시스템을 실제 프로덕트에 붙인 6개월의 여정. 실패 케이스와 학습, 그리고 지금 우리가 쓰는 구조를 공유합니다.',
      agenda: [
        { time: '16:00', label: '오프닝 — 에이전트가 왜 어려운가' },
        { time: '16:15', label: '사례 1: 요약 봇 v1에서 v2로' },
        { time: '16:40', label: '사례 2: 디자인 리뷰 에이전트 실험' },
        { time: '17:10', label: 'Q&A' },
      ],
      attending: 42,
      capacity: 80,
      speaker: { name: '임승현', team: 'AI Product · Staff Engineer', bio: '사내 AI 인프라와 에이전트 플랫폼을 담당합니다.' },
    },
    'event-1': {
      abstract: '프롬프트를 “잘 쓰는” 팁이 아니라, 팀과 함께 관리하고 발전시키는 방법에 대한 워크샵.',
      agenda: [
        { time: '10:00', label: '프롬프트를 저장하지 말자 — 대안' },
        { time: '10:30', label: '실습: 팀 프롬프트 가이드 초안' },
        { time: '11:00', label: '공유와 회고' },
      ],
      attending: 18,
      capacity: 25,
      speaker: { name: '김가은', team: 'Design System', bio: '디자인 시스템 가이드 문서를 프롬프트로 옮기고 있습니다.' },
    },
    'event-2': {
      abstract: 'Figma Make를 사내 디자인 시스템과 연결하는 핸즈온 세션. 자신의 컴포넌트를 가져와서 바로 연결합니다.',
      agenda: [
        { time: '14:00', label: 'Figma Make 개요' },
        { time: '14:30', label: '토큰 매핑 실습' },
        { time: '15:30', label: '나의 컴포넌트 연결하기' },
        { time: '16:30', label: '자유 시연' },
      ],
      attending: 31,
      capacity: 40,
      speaker: { name: '박세빈', team: 'Design Infra', bio: '디자인-엔지니어링 브릿지 역할을 합니다.' },
    },
  },
  en: {
    'event-0': {
      abstract: 'Six months of putting agents into real products — failures, learnings, and the structure we use today.',
      agenda: [
        { time: '16:00', label: 'Opening — why agents are hard' },
        { time: '16:15', label: 'Case 1: summary bot v1 → v2' },
        { time: '16:40', label: 'Case 2: design review agent' },
        { time: '17:10', label: 'Q&A' },
      ],
      attending: 42,
      capacity: 80,
      speaker: { name: 'Seunghyun Lim', team: 'AI Product · Staff Engineer', bio: 'Owns internal AI infra and agent platform.' },
    },
    'event-1': {
      abstract: 'Not "how to write better prompts" — how to manage and evolve them with your team.',
      agenda: [
        { time: '10:00', label: 'Stop saving prompts — alternatives' },
        { time: '10:30', label: 'Workshop: team prompt guide draft' },
        { time: '11:00', label: 'Share and retro' },
      ],
      attending: 18,
      capacity: 25,
      speaker: { name: 'Gaeun Kim', team: 'Design System', bio: 'Translating DS guides into prompts.' },
    },
    'event-2': {
      abstract: 'Hands-on session connecting Figma Make with your internal DS. Bring your components.',
      agenda: [
        { time: '14:00', label: 'Figma Make overview' },
        { time: '14:30', label: 'Token mapping exercise' },
        { time: '15:30', label: 'Connect your components' },
        { time: '16:30', label: 'Open demo' },
      ],
      attending: 31,
      capacity: 40,
      speaker: { name: 'Sebin Park', team: 'Design Infra', bio: 'The design-engineering bridge.' },
    },
  },
};

// Initial seed comments — per article/event/tool
const SEED_COMMENTS = {
  ko: [
    { who: '이하린', team: 'Brand Studio', text: '마지막 문단 공감 — 일주일 이상은 지켜야 진짜 내 습관이 되는 것 같아요.', ago: '2시간 전', react: ['❤️', '🙌'] },
    { who: '정민우', team: 'Kakao Brain', text: '프롬프트 라이브러리 대신 주간 회고 아이디어, 오늘부터 바로 해볼게요.', ago: '1시간 전', react: ['👍'] },
  ],
  en: [
    { who: 'Harin Lee', team: 'Brand Studio', text: 'The last paragraph — it takes more than a week for it to become a real habit.', ago: '2h ago', react: ['❤️', '🙌'] },
    { who: 'Minwoo Jung', team: 'Kakao Brain', text: 'Weekly retro instead of a prompt library — starting today.', ago: '1h ago', react: ['👍'] },
  ],
};

// Reaction emojis
const REACTIONS = ['👍', '❤️', '🎉', '🙌', '🤔', '👀'];

Object.assign(window, { ARTICLE_BODIES, REF_BODIES, TOOL_CONFIGS, EVENT_BODIES, SEED_COMMENTS, REACTIONS });
