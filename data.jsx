/* ============================================================
   Content — bilingual strings + daily feed data
   ============================================================ */

const CONTENT = {
  ko: {
    // Nav
    brand: '하루 AI',
    tagline: '매일의 AI · 디자인 소식',
    nav: {
      today: '오늘',
      discover: '탐색',
      lab: '플레이그라운드',
      stack: '내 스택',
      feed: '피드',
    },
    // Greeting
    greet: (name) => `안녕하세요, ${name} 님`,
    greetSub: '오늘의 한 컷으로 시작해볼까요',
    // Sections
    today_pick: '오늘의 이슈',
    today_pick_sub: '매일 오전 9시, 편집팀이 고른 소식',
    ai_minutes: 'AI 3분 브리핑',
    ai_minutes_sub: '업무 시작 전에 3분이면 충분해요',
    design_rss: '디자인 레퍼런스',
    design_rss_sub: '어제 하루 사내 에디터가 북마크한 글',
    playground: '이번 주 플레이그라운드',
    playground_sub: '사내에 새로 열린 AI 기능, 바로 체험',
    people: '사람들이 보고 있어요',
    upskill: '업스킬',
    talk: '번개 토크',
    trending: '지금 뜨는 키워드',
    recently: '최근 써본 도구',
    my_stack: '내 스택',
    subscribe: '구독',
    subscribed: '구독중',
    try_now: '바로 써보기',
    bookmark: '담아두기',
    view_all: '전체 보기',
    read: '읽기',
    search_ph: 'AI, 프롬프트, 디자인 툴 찾아보기',
    // Tabs
    tabs: ['전체', '리서치', '디자인', '개발', '프로덕트', '컬쳐'],
    // Chips
    chips: ['#생성AI', '#디자인시스템', '#프롬프트', '#LLM', '#피그마', '#Figma Make', '#Claude', '#프로덕트'],
    // Tooltip
    tip_today: '매일 오전 9시에 새 소식이 올라옵니다',
    // Feed badges
    badge: { new: 'NEW', beta: 'BETA', live: 'LIVE', ai: 'AI' },
    // CTA
    cta_run: '실행',
    cta_detail: '자세히',
    cta_subscribe: '+ 구독',
    // Side
    notify_title: '새 소식 알림',
    notify_sub: '관심 태그에 새 글이 올라오면 알려드려요',
    // Misc
    min_read: (n) => `${n}분 읽기`,
    ago: (n, unit) => `${n}${unit} 전`,
    people_now: (n) => `지금 ${n}명이 읽는 중`,
    slash: '  /  ',
    // Detail pages
    back: '뒤로',
    home: '홈',
    crumb: { today: '오늘', brief: 'AI 3분 브리핑', ref: '디자인 레퍼런스', lab: '플레이그라운드', event: '번개 토크', keyword: '키워드', search: '검색' },
    listed: (n) => `전체 ${n}건`,
    empty_results: '검색 결과가 없습니다',
    comment_ph: '댓글을 남겨보세요',
    comment_post: '등록',
    reactions: '반응',
    comments: '댓글',
    related: '관련 콘텐츠',
    published_at: '발행',
    shared_to: '이 글을 읽은 사람들',
    tags_label: '태그',
    rsvp: '참석 신청',
    rsvp_done: '신청 완료',
    add_cal: '캘린더에 추가',
    attending: (n) => `${n}명 참석`,
    run_input_ph: '여기에 입력하세요',
    run_run: '실행',
    run_running: '생성 중…',
    run_result: '결과',
    run_copy: '복사',
    run_copied: '복사됨',
    run_reset: '초기화',
    view_article: '본문 읽기',
    view_tool: '실행하기',
    view_event: '자세히',
    reading_time: (n) => `${n}분`,
    just_now: '방금 전',
    layout_article: { focus: '포커스', magazine: '매거진', minimal: '미니멀' },
    layout_tool: { standard: '스탠다드', split: '분할뷰', chat: '채팅' },
  },
  en: {
    brand: 'Daily AI',
    tagline: "Today's AI · Design brief",
    nav: {
      today: 'Today',
      discover: 'Discover',
      lab: 'Playground',
      stack: 'My Stack',
      feed: 'Feed',
    },
    greet: (name) => `Good morning, ${name}`,
    greetSub: "Let's start with today's pick",
    today_pick: "Today's Issue",
    today_pick_sub: 'Editors curated for you, every 9 AM',
    ai_minutes: 'AI in 3 Minutes',
    ai_minutes_sub: "Three minutes before you start your day",
    design_rss: 'Design References',
    design_rss_sub: 'Yesterday in the editors\' bookmark',
    playground: 'This Week in Playground',
    playground_sub: 'New internal AI tools — try right away',
    people: 'People are reading',
    upskill: 'Upskill',
    talk: 'Lightning Talks',
    trending: 'Trending keywords',
    recently: 'Recently used',
    my_stack: 'My Stack',
    subscribe: 'Subscribe',
    subscribed: 'Subscribed',
    try_now: 'Try now',
    bookmark: 'Save',
    view_all: 'View all',
    read: 'Read',
    search_ph: 'Search AI, prompts, design tools',
    tabs: ['All', 'Research', 'Design', 'Engineering', 'Product', 'Culture'],
    chips: ['#GenAI', '#DesignSystem', '#Prompt', '#LLM', '#Figma', '#Figma Make', '#Claude', '#Product'],
    tip_today: "A new brief drops every 9 AM",
    badge: { new: 'NEW', beta: 'BETA', live: 'LIVE', ai: 'AI' },
    cta_run: 'Launch',
    cta_detail: 'Details',
    cta_subscribe: '+ Subscribe',
    notify_title: 'Get notified',
    notify_sub: 'New posts under your tags',
    min_read: (n) => `${n} min read`,
    ago: (n, unit) => `${n}${unit} ago`,
    people_now: (n) => `${n} reading now`,
    slash: '  /  ',
    back: 'Back',
    home: 'Home',
    crumb: { today: 'Today', brief: 'AI in 3 Minutes', ref: 'Design References', lab: 'Playground', event: 'Lightning Talks', keyword: 'Keyword', search: 'Search' },
    listed: (n) => `${n} items`,
    empty_results: 'No results',
    comment_ph: 'Leave a comment',
    comment_post: 'Post',
    reactions: 'Reactions',
    comments: 'Comments',
    related: 'Related',
    published_at: 'Published',
    shared_to: 'Readers',
    tags_label: 'Tags',
    rsvp: 'RSVP',
    rsvp_done: 'RSVP confirmed',
    add_cal: 'Add to calendar',
    attending: (n) => `${n} attending`,
    run_input_ph: 'Type here',
    run_run: 'Run',
    run_running: 'Generating…',
    run_result: 'Result',
    run_copy: 'Copy',
    run_copied: 'Copied',
    run_reset: 'Reset',
    view_article: 'Read',
    view_tool: 'Launch',
    view_event: 'Details',
    reading_time: (n) => `${n} min`,
    just_now: 'just now',
    layout_article: { focus: 'Focus', magazine: 'Magazine', minimal: 'Minimal' },
    layout_tool: { standard: 'Standard', split: 'Split', chat: 'Chat' },
  }
};

// Today's pick — hero card
const HERO = {
  ko: {
    id: 'today-2026-04-20',
    tag: '오늘의 이슈',
    date: '2026. 04. 20. 월요일',
    title: '“디자이너의 생산성은 툴이 아니라 습관에서 나온다”',
    body: '매일 쓰는 AI 도구가 느리게 느껴진다면, 프롬프트 대신 워크플로우를 먼저 바꿔야 할 때. 사내 디자이너 7인이 말하는 루틴을 모았습니다.',
    author: '이수민',
    read: 7,
    readers: 214,
    tags: ['#루틴', '#프로덕티비티', '#AI 디자인'],
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&h=900&fit=crop&q=75',
  },
  en: {
    id: 'today-2026-04-20',
    tag: "Today's Issue",
    date: 'Mon, Apr 20, 2026',
    title: '"Designer productivity comes from habits, not tools"',
    body: 'If the AI tool you use every day feels slow, it might be the workflow — not the prompt. Seven in-house designers share their rituals.',
    author: 'Sumin Lee',
    read: 7,
    readers: 214,
    tags: ['#routine', '#productivity', '#AI design'],
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&h=900&fit=crop&q=75',
  }
};

// AI 3 Minutes briefing
const BRIEF = {
  ko: [
    { k: '01', title: 'Claude 4.5 Haiku, 긴 컨텍스트에서 20% 빨라졌다', tag: 'LLM', min: 3, ago: '2h' },
    { k: '02', title: 'Figma Make, 컴포넌트 단위 자동 변환 지원', tag: '디자인 툴', min: 2, ago: '4h' },
    { k: '03', title: '사내 Slack에 AI 요약 봇 v2 출시', tag: '사내 소식', min: 2, ago: '6h' },
    { k: '04', title: 'GPT 기반 코드리뷰, PR 리뷰 시간 40% 단축', tag: '엔지니어링', min: 4, ago: '9h' },
  ],
  en: [
    { k: '01', title: 'Claude 4.5 Haiku gets 20% faster on long context', tag: 'LLM', min: 3, ago: '2h' },
    { k: '02', title: 'Figma Make adds component-level conversion', tag: 'Design Tools', min: 2, ago: '4h' },
    { k: '03', title: 'Internal Slack AI summary bot v2 released', tag: 'Internal', min: 2, ago: '6h' },
    { k: '04', title: 'GPT code review cuts PR review time by 40%', tag: 'Engineering', min: 4, ago: '9h' },
  ],
};

// Design references
const REFS = {
  ko: [
    { title: 'Linear의 새 프로덕트 페이지 인터랙션 해부', src: 'refactoring.fm', tag: '디자인', likes: 42, img: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?w=900&h=600&fit=crop&q=75' },
    { title: '색 10개로 끝내는 브랜드 팔레트 설계', src: 'brandnew.io', tag: '브랜딩', likes: 31, img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&h=600&fit=crop&q=75' },
    { title: 'Figma Config 2026 발표 요약 ― 5분 컷', src: 'ux-collective', tag: '컨퍼런스', likes: 88, img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&h=600&fit=crop&q=75' },
    { title: '에이전트 UI 패턴 11선: 지금 쓸 수 있는 것들', src: '사내 블로그', tag: 'AI UX', likes: 65, img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&h=600&fit=crop&q=75' },
  ],
  en: [
    { title: "Dissecting Linear's new product page interactions", src: 'refactoring.fm', tag: 'Design', likes: 42, img: 'https://images.unsplash.com/photo-1561070791-2526d30994b8?w=900&h=600&fit=crop&q=75' },
    { title: '10-color brand palette design', src: 'brandnew.io', tag: 'Branding', likes: 31, img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&h=600&fit=crop&q=75' },
    { title: 'Figma Config 2026 in 5 minutes', src: 'ux-collective', tag: 'Conference', likes: 88, img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&h=600&fit=crop&q=75' },
    { title: '11 agent UI patterns you can use today', src: 'Internal Blog', tag: 'AI UX', likes: 65, img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&h=600&fit=crop&q=75' },
  ]
};

// Playground tools
const TOOLS = {
  ko: [
    { name: 'Brief → Deck', desc: '문서 한 장으로 10장 덱 초안을 뽑습니다', tag: 'AI', users: 128, icon: 'sparkle', status: 'NEW' },
    { name: '카피라이터', desc: '버튼 문구, 제목, 에러 메시지 — 톤 맞춰 제안', tag: 'AI', users: 312, icon: 'chat', status: null },
    { name: '이미지 리터칭', desc: '누끼 + 보정 + 리사이즈 한 번에', tag: 'Design', users: 204, icon: 'image', status: 'BETA' },
    { name: '프롬프트 라이브러리', desc: '팀이 검증한 프롬프트 230개', tag: 'Prompt', users: 541, icon: 'layers', status: null },
    { name: 'UI 리뷰봇', desc: 'Figma 프레임 드래그 → 접근성·일관성 리포트', tag: 'Design', users: 94, icon: 'eye', status: 'NEW' },
    { name: '리서치 요약기', desc: '인터뷰 녹취 → 핵심 인용 + 태그', tag: 'Research', users: 156, icon: 'doc', status: null },
  ],
  en: [
    { name: 'Brief → Deck', desc: 'Turn a one-pager into a 10-slide draft', tag: 'AI', users: 128, icon: 'sparkle', status: 'NEW' },
    { name: 'Copy Writer', desc: 'Buttons, titles, errors — on your brand tone', tag: 'AI', users: 312, icon: 'chat', status: null },
    { name: 'Image Retoucher', desc: 'Cutout, color, resize — one shot', tag: 'Design', users: 204, icon: 'image', status: 'BETA' },
    { name: 'Prompt Library', desc: '230 prompts vetted by the team', tag: 'Prompt', users: 541, icon: 'layers', status: null },
    { name: 'UI Review Bot', desc: 'Drop a Figma frame → a11y + consistency report', tag: 'Design', users: 94, icon: 'eye', status: 'NEW' },
    { name: 'Research Summarizer', desc: 'Interview transcript → quotes + tags', tag: 'Research', users: 156, icon: 'doc', status: null },
  ]
};

// People reading
const PEOPLE = {
  ko: [
    { who: '김민재', team: 'Kakao Brain', topic: '멀티모달 에이전트 설계' },
    { who: '이서연', team: '다음 프론트', topic: '디자인 토큰 자동화' },
    { who: '박지후', team: 'AI Product', topic: '프롬프트 버전 관리' },
    { who: '최예진', team: 'Brand Studio', topic: 'AI로 브랜드 일관성 유지하기' },
  ],
  en: [
    { who: 'Minjae Kim', team: 'Kakao Brain', topic: 'Multimodal agent design' },
    { who: 'Seoyeon Lee', team: 'Daum Frontend', topic: 'Design token automation' },
    { who: 'Jihu Park', team: 'AI Product', topic: 'Prompt versioning' },
    { who: 'Yejin Choi', team: 'Brand Studio', topic: 'Brand consistency with AI' },
  ]
};

// Keyword trending
const TRENDS = {
  ko: [
    { k: 'Claude 4.5 Haiku', chg: 12 },
    { k: '디자인 토큰', chg: 8 },
    { k: 'Figma Make', chg: 5 },
    { k: '에이전트 UX', chg: -2 },
    { k: '멀티모달', chg: 0 },
    { k: '프롬프트 v2', chg: -4 },
  ],
  en: [
    { k: 'Claude 4.5 Haiku', chg: 12 },
    { k: 'Design Tokens', chg: 8 },
    { k: 'Figma Make', chg: 5 },
    { k: 'Agent UX', chg: -2 },
    { k: 'Multimodal', chg: 0 },
    { k: 'Prompt v2', chg: -4 },
  ]
};

// Events / Talks
const EVENTS = {
  ko: [
    { when: '4. 23. 목  16:00', title: '사내 AI 번개 토크 #14 — 에이전트 실전', host: '임승현', room: 'D홀' },
    { when: '4. 25. 토  10:00', title: '디자이너를 위한 프롬프트 워크샵', host: '김가은', room: '온라인' },
    { when: '5. 02. 토  14:00', title: 'Figma Make 핸즈온', host: '박세빈', room: '카카오판교' },
  ],
  en: [
    { when: 'Thu 4/23  16:00', title: 'Internal AI Lightning Talk #14 — Agents in Practice', host: 'Seunghyun Lim', room: 'Hall D' },
    { when: 'Sat 4/25  10:00', title: 'Prompt Workshop for Designers', host: 'Gaeun Kim', room: 'Online' },
    { when: 'Sat 5/02  14:00', title: 'Figma Make Hands-on', host: 'Sebin Park', room: 'Kakao Pangyo' },
  ]
};

Object.assign(window, { CONTENT, HERO, BRIEF, REFS, TOOLS, PEOPLE, TRENDS, EVENTS });

/* ============================================================
   Derived ids — slug each item so routing works
   ============================================================ */
const slug = (s) => String(s || '')
  .toLowerCase()
  .replace(/[^\w\s가-힣一-龥]/g, '')
  .replace(/\s+/g, '-')
  .slice(0, 40) || Math.random().toString(36).slice(2, 8);

['ko', 'en'].forEach(L => {
  BRIEF[L].forEach((b, i) => b.id = `brief-${b.k}-${i}`);
  REFS[L].forEach((r, i)  => r.id = `ref-${i}-${slug(r.src)}`);
  TOOLS[L].forEach((t, i) => t.id = `tool-${i}-${slug(t.name)}`);
  EVENTS[L].forEach((e, i)=> e.id = `event-${i}`);
  TRENDS[L].forEach((k, i)=> k.id = `kw-${i}-${slug(k.k)}`);
});
